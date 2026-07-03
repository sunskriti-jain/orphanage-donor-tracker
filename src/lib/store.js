import { useCallback, useEffect, useState } from 'react';
import { makeId } from './id';
import { todayISO } from './dates';
import { buildSeedDonations, buildSeedDonors, buildSeedUpdates } from './seed';

const KEYS = {
  donors: 'odt_donors_v1',
  donations: 'odt_donations_v1',
  updates: 'odt_updates_v1',
};

function loadInitial() {
  try {
    const donorsRaw = localStorage.getItem(KEYS.donors);
    const donationsRaw = localStorage.getItem(KEYS.donations);
    const updatesRaw = localStorage.getItem(KEYS.updates);
    if (donorsRaw && donationsRaw && updatesRaw) {
      return {
        donors: JSON.parse(donorsRaw),
        donations: JSON.parse(donationsRaw),
        updates: JSON.parse(updatesRaw),
      };
    }
  } catch {
    // fall through to seed
  }
  const donors = buildSeedDonors();
  const donations = buildSeedDonations(donors);
  const updates = buildSeedUpdates();
  return { donors, donations, updates };
}

export function useAppData() {
  const [data, setData] = useState(loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(KEYS.donors, JSON.stringify(data.donors));
      localStorage.setItem(KEYS.donations, JSON.stringify(data.donations));
      localStorage.setItem(KEYS.updates, JSON.stringify(data.updates));
    } catch {
      // storage unavailable, ignore
    }
  }, [data]);

  const addDonor = useCallback((donor) => {
    setData((prev) => ({
      ...prev,
      donors: [{ id: makeId(), createdAt: todayISO(), ...donor }, ...prev.donors],
    }));
  }, []);

  const updateDonor = useCallback((id, patch) => {
    setData((prev) => ({
      ...prev,
      donors: prev.donors.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    }));
  }, []);

  const deleteDonor = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      donors: prev.donors.filter((d) => d.id !== id),
      donations: prev.donations.filter((don) => don.donorId !== id),
    }));
  }, []);

  const addDonation = useCallback((donorId, donation) => {
    setData((prev) => ({
      ...prev,
      donations: [{ id: makeId(), donorId, ...donation }, ...prev.donations],
    }));
  }, []);

  const updateDonation = useCallback((id, patch) => {
    setData((prev) => ({
      ...prev,
      donations: prev.donations.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    }));
  }, []);

  const deleteDonation = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      donations: prev.donations.filter((d) => d.id !== id),
    }));
  }, []);

  const addUpdate = useCallback((update) => {
    setData((prev) => ({
      ...prev,
      updates: [{ id: makeId(), ...update }, ...prev.updates],
    }));
  }, []);

  const updateUpdate = useCallback((id, patch) => {
    setData((prev) => ({
      ...prev,
      updates: prev.updates.map((u) => (u.id === id ? { ...u, ...patch } : u)),
    }));
  }, []);

  const deleteUpdate = useCallback((id) => {
    setData((prev) => ({
      ...prev,
      updates: prev.updates.filter((u) => u.id !== id),
    }));
  }, []);

  return {
    donors: data.donors,
    donations: data.donations,
    updates: data.updates,
    addDonor,
    updateDonor,
    deleteDonor,
    addDonation,
    updateDonation,
    deleteDonation,
    addUpdate,
    updateUpdate,
    deleteUpdate,
  };
}
