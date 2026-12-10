import type { SavedPatronKey } from "~/types";

const PATRON_KEYS_IDB_KEY = "patron-keys";

export const usePatronKeys = () => {
  const idb = useIdb();

  const savePatronKey = async (params: { mnemonic: string }) => {
    await idb.set(PATRON_KEYS_IDB_KEY, { mnemonic: params.mnemonic });
  };

  const getPatronSavedKey = async () => {
    return await idb.get<SavedPatronKey>(PATRON_KEYS_IDB_KEY);
  };

  const removePatronSavedKey = async () => {
    await idb.del(PATRON_KEYS_IDB_KEY);
  };

  return { savePatronKey, getPatronSavedKey, removePatronSavedKey };
};
