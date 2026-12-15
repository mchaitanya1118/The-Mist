'use client';

import React, { useState, useEffect, useMemo, type FormEvent } from 'react';
import Link from 'next/link';
import { BrandLogo, ArrowRightIcon } from '../../components/Icons';
import type { ResortStore, ReservationItem, ReservationStatus } from '../../lib/store';
import type { ExperienceItem } from '../../lib/resort-data';
import './admin.css';

type AdminTab = 'overview' | 'reservations' | 'stays' | 'experiences' | 'gallery' | 'settings';

const ADMIN_PASSCODE = 'mist2026';

function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [store, setStore] = useState<ResortStore | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Reservation filters & new reservation form
  const [statusFilter, setStatusFilter] = useState<'all' | ReservationStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewRes, setShowNewRes] = useState(false);
  const [newRes, setNewRes] = useState({
    guestName: '',
    mobile: '',
    stayName: 'Eagle Eye Nest',
    checkIn: '',
    checkOut: '',
    guests: '2 Adults',
    notes: '',
    status: 'confirmed' as ReservationStatus,
  });

  // Destinations text input
  const [destinationsText, setDestinationsText] = useState('');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchStore = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/resort', { cache: 'no-store' });
      const data: ResortStore = await res.json();
      setStore(data);
      setDestinationsText(data.settings.destinations.join(', '));
      if (data.stays[0]) {
        setNewRes((prev) => ({ ...prev, stayName: data.stays[0].name }));
      }
    } catch {
      notify('Could not load resort data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('mist_admin_auth') === '1') {
      setAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchStore();
    }
  }, [authenticated]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem('mist_admin_auth', '1');
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Try mist2026.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('mist_admin_auth');
    setAuthenticated(false);
    setPasscode('');
  };

  const saveResortStore = async (nextStore: ResortStore, message = 'Changes saved & live on site.') => {
    setSaving(true);
    try {
      const res = await fetch('/api/resort', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextStore),
      });
      if (!res.ok) throw new Error('Save failed');
      const saved: ResortStore = await res.json();
      setStore(saved);
      setDestinationsText(saved.settings.destinations.join(', '));
      notify(message);
    } catch {
      notify('Error saving changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: ReservationStatus) => {
    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      const updated: ReservationItem = await res.json();
      setStore((prev) =>
        prev
          ? {
              ...prev,
              reservations: prev.reservations.map((r) => (r.id === id ? updated : r)),
            }
          : prev
      );
      notify(`Reservation ${id} marked as ${status.replace('_', ' ')}.`);
    } catch {
      notify('Failed to update reservation status.');
    }
  };

  const handleDeleteReservation = async (id: string) => {
    if (!window.confirm(`Delete reservation ${id}?`)) return;
    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Delete failed');
      setStore((prev) =>
        prev
          ? {
              ...prev,
              reservations: prev.reservations.filter((r) => r.id !== id),
            }
          : prev
      );
      notify(`Reservation ${id} removed.`);
    } catch {
      notify('Failed to delete reservation.');
    }
  };

  const handleCreateReservation = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRes),
      });
      if (!res.ok) {
        const err = await res.json();
        notify(err.error || 'Could not create reservation.');
        return;
      }
      const created: ReservationItem = await res.json();
      setStore((prev) =>
        prev ? { ...prev, reservations: [created, ...prev.reservations] } : prev
      );
      setShowNewRes(false);
      setNewRes({
        guestName: '',
        mobile: '',
        stayName: store?.stays[0]?.name || 'Eagle Eye Nest',
        checkIn: '',
        checkOut: '',
        guests: '2 Adults',
        notes: '',
        status: 'confirmed',
      });
      notify(`Reservation ${created.id} created.`);
    } catch {
      notify('Error creating reservation.');
    }
  };

  const filteredReservations = useMemo(() => {
    if (!store) return [];
    const q = searchQuery.trim().toLowerCase();
    return store.reservations.filter((r) => {
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchesQuery =
        !q ||
        r.guestName.toLowerCase().includes(q) ||
        r.mobile.toLowerCase().includes(q) ||
        r.stayName.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [store, statusFilter, searchQuery]);

  const metrics = useMemo(() => {
    const list = store?.reservations ?? [];
    const pending = list.filter((r) => r.status === 'pending').length;
    const active = list.filter((r) => r.status === 'confirmed' || r.status === 'checked_in').length;
    const revenue = list
      .filter((r) => r.status !== 'cancelled')
      .reduce((sum, r) => sum + (r.estimatedTotal || 0), 0);
    return { total: list.length, pending, active, revenue };
  }, [store]);

  if (!authenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login__card">
          <BrandLogo variant="dark" />
          <span className="admin-login__badge">Resort Control Center</span>
          <h1 className="admin-login__title">Admin Sign In</h1>
          <p className="admin-login__sub">
            Manage reservations, couple tariffs, experiences, gallery, and site details.
          </p>
          <form className="admin-login__form" onSubmit={handleLogin}>
            <input
              type="password"
              className="admin-login__input"
              placeholder="Enter admin passcode"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              autoFocus
            />
            {authError && <p className="modal-error">{authError}</p>}
            <button type="submit" className="btn-gold btn-gold--full">
              Enter Admin Console <ArrowRightIcon size={15} />
            </button>
          </form>
          <p className="admin-login__hint">
            Default passcode: <code>mist2026</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      {/* Mobile Header Bar */}
      <div className="admin-mobile-bar">
        <strong>THE MIST · Admin</strong>
        <button type="button" onClick={() => setSidebarOpen((s) => !s)}>
          {sidebarOpen ? 'Close Menu' : 'Menu'}
        </button>
      </div>

      {/* Left Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__brand">
          <BrandLogo variant="light" />
          <span className="admin-sidebar__tag">Admin Console</span>
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'reservations', label: 'Reservations', count: metrics.pending },
              { id: 'stays', label: 'Stays & Tariffs' },
              { id: 'experiences', label: 'Experiences' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'settings', label: 'Site & Contact' },
            ] as { id: AdminTab; label: string; count?: number }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`admin-nav__btn ${activeTab === tab.id ? 'admin-nav__btn--active' : ''}`}
              onClick={() => {
                setActiveTab(tab.id);
                setSidebarOpen(false);
              }}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="admin-nav__pill">{tab.count}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <Link href="/" className="admin-sidebar__link">
            View Live Website <ArrowRightIcon size={13} />
          </Link>
          <button type="button" className="admin-sidebar__logout" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {loading || !store ? (
          <div className="admin-panel">Loading resort control center...</div>
        ) : (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">THE MIST · MANAGEMENT</p>
                    <h1 className="admin-topbar__title">Resort Overview</h1>
                    <p className="admin-topbar__sub">
                      Live summary of reservations, stays, and website content.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="btn-gold"
                      onClick={() => {
                        setActiveTab('reservations');
                        setShowNewRes(true);
                      }}
                    >
                      + New Reservation
                    </button>
                  </div>
                </div>

                <div className="admin-kpis">
                  <div className="admin-kpi">
                    <span className="admin-kpi__label">Total Bookings</span>
                    <span className="admin-kpi__value">{metrics.total}</span>
                    <span className="admin-kpi__note">All recorded enquiries &amp; stays</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi__label">Pending Approval</span>
                    <span className="admin-kpi__value">{metrics.pending}</span>
                    <span className="admin-kpi__note">Awaiting concierge confirmation</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi__label">Confirmed / In-House</span>
                    <span className="admin-kpi__value">{metrics.active}</span>
                    <span className="admin-kpi__note">Active &amp; upcoming couple stays</span>
                  </div>
                  <div className="admin-kpi">
                    <span className="admin-kpi__label">Estimated Revenue</span>
                    <span className="admin-kpi__value">{formatINR(metrics.revenue)}</span>
                    <span className="admin-kpi__note">Excluding cancelled bookings</span>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel__head">
                    <h2 className="admin-panel__title">Recent Reservations</h2>
                    <button
                      type="button"
                      className="admin-btn-sm"
                      onClick={() => setActiveTab('reservations')}
                    >
                      Manage All →
                    </button>
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Guest</th>
                          <th>Villa</th>
                          <th>Dates</th>
                          <th>Est. Tariff</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {store.reservations.slice(0, 5).map((r) => (
                          <tr key={r.id}>
                            <td className="admin-guest">
                              <strong>{r.guestName}</strong>
                              <small>
                                {r.id} · {r.mobile}
                              </small>
                            </td>
                            <td>{r.stayName}</td>
                            <td>
                              {r.checkIn} → {r.checkOut}
                            </td>
                            <td>
                              <strong>{formatINR(r.estimatedTotal)}</strong>
                            </td>
                            <td>
                              <select
                                className={`admin-status-select status--${r.status}`}
                                value={r.status}
                                onChange={(e) =>
                                  handleStatusChange(r.id, e.target.value as ReservationStatus)
                                }
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="checked_in">Checked In</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* RESERVATIONS TAB */}
            {activeTab === 'reservations' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">FRONT DESK</p>
                    <h1 className="admin-topbar__title">Reservations</h1>
                    <p className="admin-topbar__sub">
                      Confirm bookings, message guests on WhatsApp, or add manual reservations.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="btn-gold"
                      onClick={() => setShowNewRes((prev) => !prev)}
                    >
                      {showNewRes ? 'Close Form' : '+ Add Reservation'}
                    </button>
                  </div>
                </div>

                {showNewRes && (
                  <form className="admin-panel" onSubmit={handleCreateReservation}>
                    <div className="admin-panel__head">
                      <h2 className="admin-panel__title">New Manual Reservation</h2>
                    </div>
                    <div className="admin-form-grid">
                      <label className="admin-field">
                        <span>Guest Name</span>
                        <input
                          required
                          placeholder="e.g. Ananya & Vikram"
                          value={newRes.guestName}
                          onChange={(e) => setNewRes({ ...newRes, guestName: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Mobile Number</span>
                        <input
                          required
                          placeholder="+91 98765 43210"
                          value={newRes.mobile}
                          onChange={(e) => setNewRes({ ...newRes, mobile: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Accommodation</span>
                        <select
                          value={newRes.stayName}
                          onChange={(e) => setNewRes({ ...newRes, stayName: e.target.value })}
                        >
                          {store.stays.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name} (₹ {s.price})
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="admin-field">
                        <span>Guests</span>
                        <input
                          value={newRes.guests}
                          onChange={(e) => setNewRes({ ...newRes, guests: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Check In</span>
                        <input
                          type="date"
                          required
                          value={newRes.checkIn}
                          onChange={(e) => setNewRes({ ...newRes, checkIn: e.target.value })}
                        />
                      </label>
                      <label className="admin-field">
                        <span>Check Out</span>
                        <input
                          type="date"
                          required
                          min={newRes.checkIn}
                          value={newRes.checkOut}
                          onChange={(e) => setNewRes({ ...newRes, checkOut: e.target.value })}
                        />
                      </label>
                      <label className="admin-field admin-form-grid--full">
                        <span>Special Requests / Notes</span>
                        <input
                          placeholder="Breakfast preference, Jeep safari, honeymoon decor..."
                          value={newRes.notes}
                          onChange={(e) => setNewRes({ ...newRes, notes: e.target.value })}
                        />
                      </label>
                    </div>
                    <div style={{ marginTop: 18 }}>
                      <button type="submit" className="btn-gold">
                        Save Reservation <ArrowRightIcon size={14} />
                      </button>
                    </div>
                  </form>
                )}

                <div className="admin-panel">
                  <div className="admin-filters">
                    <div className="admin-pills">
                      {(
                        [
                          { id: 'all', label: 'All' },
                          { id: 'pending', label: 'Pending' },
                          { id: 'confirmed', label: 'Confirmed' },
                          { id: 'checked_in', label: 'Checked In' },
                          { id: 'cancelled', label: 'Cancelled' },
                        ] as { id: 'all' | ReservationStatus; label: string }[]
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          className={`admin-pill ${statusFilter === f.id ? 'admin-pill--active' : ''}`}
                          onClick={() => setStatusFilter(f.id)}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="search"
                      className="admin-search"
                      placeholder="Search guest, mobile, villa, ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Guest</th>
                          <th>Stay &amp; Guests</th>
                          <th>Dates</th>
                          <th>Notes</th>
                          <th>Tariff</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredReservations.length === 0 ? (
                          <tr>
                            <td colSpan={7} style={{ textAlign: 'center', padding: 28, color: '#6b7269' }}>
                              No matching reservations found.
                            </td>
                          </tr>
                        ) : (
                          filteredReservations.map((r) => {
                            const digits = r.mobile.replace(/[^0-9]/g, '');
                            const waMsg = `Hello ${r.guestName}, thank you for choosing The Mist Mountain Retreat, Kerala! Your stay in ${r.stayName} (${r.checkIn} to ${r.checkOut}) is ${r.status.replace('_', ' ')}.`;
                            return (
                              <tr key={r.id}>
                                <td className="admin-guest">
                                  <strong>{r.guestName}</strong>
                                  <small>
                                    {r.id} · {r.mobile}
                                  </small>
                                </td>
                                <td className="admin-guest">
                                  <strong>{r.stayName}</strong>
                                  <small>{r.guests}</small>
                                </td>
                                <td style={{ whiteSpace: 'nowrap' }}>
                                  {r.checkIn}
                                  <br />
                                  <small style={{ color: '#6b7269' }}>to {r.checkOut}</small>
                                </td>
                                <td className="admin-notes">{r.notes || '—'}</td>
                                <td>
                                  <strong>{formatINR(r.estimatedTotal)}</strong>
                                </td>
                                <td>
                                  <select
                                    className={`admin-status-select status--${r.status}`}
                                    value={r.status}
                                    onChange={(e) =>
                                      handleStatusChange(r.id, e.target.value as ReservationStatus)
                                    }
                                  >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="checked_in">Checked In</option>
                                    <option value="cancelled">Cancelled</option>
                                  </select>
                                </td>
                                <td>
                                  <div className="admin-row-actions">
                                    {digits && (
                                      <a
                                        href={`https://wa.me/${digits}?text=${encodeURIComponent(waMsg)}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="admin-btn-sm admin-btn-sm--wa"
                                      >
                                        WhatsApp
                                      </a>
                                    )}
                                    <button
                                      type="button"
                                      className="admin-btn-sm admin-btn-sm--danger"
                                      onClick={() => handleDeleteReservation(r.id)}
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* STAYS & TARIFFS TAB */}
            {activeTab === 'stays' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">ACCOMMODATIONS</p>
                    <h1 className="admin-topbar__title">Stays &amp; Tariffs</h1>
                    <p className="admin-topbar__sub">
                      Update couple rates, descriptions, and imagery — changes update the live site immediately.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="admin-btn-sm"
                      onClick={() =>
                        setStore({
                          ...store,
                          stays: [
                            ...store.stays,
                            {
                              id: `stay-${Date.now()}`,
                              name: 'New Mountain Villa',
                              subtitle: 'Panoramic hill view · Breakfast included.',
                              price: '20,000',
                              rateNote: 'Couples · Breakfast included',
                              image: '/images/stay-pool-villa.jpg',
                              heroImage: '/images/stay-pool-villa.jpg',
                              highlights: ['Private balcony', 'Complimentary breakfast'],
                              available: true,
                            },
                          ],
                        })
                      }
                    >
                      + Add Stay
                    </button>
                    <button
                      type="button"
                      className="btn-gold"
                      disabled={saving}
                      onClick={() => saveResortStore(store, 'Stays & tariffs updated on live site.')}
                    >
                      {saving ? 'Saving...' : 'Save Stays'}
                    </button>
                  </div>
                </div>

                <div className="admin-cards-grid">
                  {store.stays.map((stay, idx) => (
                    <div key={stay.id} className="admin-item-card">
                      <div className="admin-item-card__media">
                        <img src={stay.image} alt={stay.name} />
                      </div>
                      <div className="admin-item-card__body">
                        <label className="admin-field">
                          <span>Villa Name</span>
                          <input
                            value={stay.name}
                            onChange={(e) => {
                              const next = [...store.stays];
                              next[idx] = { ...stay, name: e.target.value };
                              setStore({ ...store, stays: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Couple Rate (₹ / night)</span>
                          <input
                            value={stay.price}
                            onChange={(e) => {
                              const next = [...store.stays];
                              next[idx] = { ...stay, price: e.target.value };
                              setStore({ ...store, stays: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Short Subtitle</span>
                          <input
                            value={stay.subtitle}
                            onChange={(e) => {
                              const next = [...store.stays];
                              next[idx] = { ...stay, subtitle: e.target.value };
                              setStore({ ...store, stays: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Thumbnail Image Path / URL</span>
                          <input
                            value={stay.image}
                            onChange={(e) => {
                              const next = [...store.stays];
                              next[idx] = { ...stay, image: e.target.value };
                              setStore({ ...store, stays: next });
                            }}
                          />
                        </label>
                        {store.stays.length > 1 && (
                          <button
                            type="button"
                            className="admin-btn-sm admin-btn-sm--danger"
                            onClick={() =>
                              setStore({
                                ...store,
                                stays: store.stays.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove Stay
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* EXPERIENCES TAB */}
            {activeTab === 'experiences' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">CURATED ACTIVITIES</p>
                    <h1 className="admin-topbar__title">Experiences</h1>
                    <p className="admin-topbar__sub">
                      Manage Tea Plantation Visits, Jeep Safaris, Private Dining, and In-House Activities.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="btn-gold"
                      disabled={saving}
                      onClick={() => saveResortStore(store, 'Experiences updated on live site.')}
                    >
                      {saving ? 'Saving...' : 'Save Experiences'}
                    </button>
                  </div>
                </div>

                <div className="admin-cards-grid">
                  {store.experiences.map((exp, idx) => (
                    <div key={exp.id} className="admin-item-card">
                      <div className="admin-item-card__media">
                        <img src={exp.image} alt={exp.title} />
                      </div>
                      <div className="admin-item-card__body">
                        <label className="admin-field">
                          <span>Experience Title</span>
                          <input
                            value={exp.title}
                            onChange={(e) => {
                              const next = [...store.experiences];
                              next[idx] = { ...exp, title: e.target.value };
                              setStore({ ...store, experiences: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Icon Style</span>
                          <select
                            value={exp.iconKey}
                            onChange={(e) => {
                              const next = [...store.experiences];
                              next[idx] = {
                                ...exp,
                                iconKey: e.target.value as ExperienceItem['iconKey'],
                              };
                              setStore({ ...store, experiences: next });
                            }}
                          >
                            <option value="tea">Tea Leaves</option>
                            <option value="dining">Private Dining</option>
                            <option value="spa">Wellness &amp; Spa</option>
                            <option value="trails">Mountain Trails / Safari</option>
                          </select>
                        </label>
                        <label className="admin-field">
                          <span>Description</span>
                          <textarea
                            value={exp.description}
                            onChange={(e) => {
                              const next = [...store.experiences];
                              next[idx] = { ...exp, description: e.target.value };
                              setStore({ ...store, experiences: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Image Path / URL</span>
                          <input
                            value={exp.image}
                            onChange={(e) => {
                              const next = [...store.experiences];
                              next[idx] = { ...exp, image: e.target.value };
                              setStore({ ...store, experiences: next });
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* GALLERY TAB */}
            {activeTab === 'gallery' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">VISUAL JOURNEY</p>
                    <h1 className="admin-topbar__title">Gallery Manager</h1>
                    <p className="admin-topbar__sub">
                      Add, edit captions, or remove photos shown in the Gallery carousel &amp; lightbox.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="admin-btn-sm"
                      onClick={() =>
                        setStore({
                          ...store,
                          gallery: [
                            ...store.gallery,
                            {
                              id: `img-${Date.now()}`,
                              src: '/images/hero-aerial.jpg',
                              alt: 'The Mist Kerala view',
                              caption: 'New resort photo',
                            },
                          ],
                        })
                      }
                    >
                      + Add Photo
                    </button>
                    <button
                      type="button"
                      className="btn-gold"
                      disabled={saving}
                      onClick={() => saveResortStore(store, 'Gallery updated on live site.')}
                    >
                      {saving ? 'Saving...' : 'Save Gallery'}
                    </button>
                  </div>
                </div>

                <div className="admin-cards-grid">
                  {store.gallery.map((item, idx) => (
                    <div key={item.id} className="admin-item-card">
                      <div className="admin-item-card__media">
                        <img src={item.src} alt={item.alt} />
                      </div>
                      <div className="admin-item-card__body">
                        <label className="admin-field">
                          <span>Caption</span>
                          <input
                            value={item.caption}
                            onChange={(e) => {
                              const next = [...store.gallery];
                              next[idx] = { ...item, caption: e.target.value };
                              setStore({ ...store, gallery: next });
                            }}
                          />
                        </label>
                        <label className="admin-field">
                          <span>Image Path / URL</span>
                          <input
                            value={item.src}
                            onChange={(e) => {
                              const next = [...store.gallery];
                              next[idx] = { ...item, src: e.target.value };
                              setStore({ ...store, gallery: next });
                            }}
                          />
                        </label>
                        {store.gallery.length > 4 && (
                          <button
                            type="button"
                            className="admin-btn-sm admin-btn-sm--danger"
                            onClick={() =>
                              setStore({
                                ...store,
                                gallery: store.gallery.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* SITE & CONTACT SETTINGS TAB */}
            {activeTab === 'settings' && (
              <>
                <div className="admin-topbar">
                  <div>
                    <p className="micro-label">BRAND &amp; CONTACT</p>
                    <h1 className="admin-topbar__title">Site &amp; Contact Settings</h1>
                    <p className="admin-topbar__sub">
                      Control Hero copy, Welcome text, WhatsApp &amp; phone numbers, and destinations.
                    </p>
                  </div>
                  <div className="admin-topbar__actions">
                    <button
                      type="button"
                      className="btn-gold"
                      disabled={saving}
                      onClick={() => {
                        const parsedDestinations = destinationsText
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        saveResortStore(
                          {
                            ...store,
                            settings: { ...store.settings, destinations: parsedDestinations },
                          },
                          'Site & contact settings saved.'
                        );
                      }}
                    >
                      {saving ? 'Saving...' : 'Save Settings'}
                    </button>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel__head">
                    <h2 className="admin-panel__title">Hero &amp; Welcome Content</h2>
                  </div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Hero Eyebrow</span>
                      <input
                        value={store.settings.heroEyebrow}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, heroEyebrow: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Welcome Heading</span>
                      <input
                        value={store.settings.welcomeTitle}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, welcomeTitle: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Hero Title — Line 1</span>
                      <input
                        value={store.settings.heroTitleLine1}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, heroTitleLine1: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Hero Title — Line 2</span>
                      <input
                        value={store.settings.heroTitleLine2}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, heroTitleLine2: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field admin-form-grid--full">
                      <span>Hero Subtitle</span>
                      <textarea
                        value={store.settings.heroSubtitle}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, heroSubtitle: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field admin-form-grid--full">
                      <span>Welcome Paragraph</span>
                      <textarea
                        value={store.settings.welcomeCopy}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, welcomeCopy: e.target.value },
                          })
                        }
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel__head">
                    <h2 className="admin-panel__title">Reservations Contact &amp; Destinations</h2>
                  </div>
                  <div className="admin-form-grid">
                    <label className="admin-field">
                      <span>Primary Phone &amp; WhatsApp (digits with country code)</span>
                      <input
                        value={store.settings.primaryPhone}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, primaryPhone: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Primary Phone Display</span>
                      <input
                        value={store.settings.primaryPhoneDisplay}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, primaryPhoneDisplay: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Secondary Phone (digits)</span>
                      <input
                        value={store.settings.secondaryPhone}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, secondaryPhone: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field">
                      <span>Secondary Phone Display</span>
                      <input
                        value={store.settings.secondaryPhoneDisplay}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, secondaryPhoneDisplay: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field admin-form-grid--full">
                      <span>Location Label</span>
                      <input
                        value={store.settings.locationText}
                        onChange={(e) =>
                          setStore({
                            ...store,
                            settings: { ...store.settings, locationText: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label className="admin-field admin-form-grid--full">
                      <span>Resorts Available In (comma-separated)</span>
                      <input
                        value={destinationsText}
                        onChange={(e) => setDestinationsText(e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </main>

      {toast && <div className="admin-toast">{toast}</div>}
    </div>
  );
}
