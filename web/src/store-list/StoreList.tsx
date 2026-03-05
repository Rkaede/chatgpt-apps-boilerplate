import React from "react";
import { useOpenAiGlobal } from "../useOpenAi";
import type { Store } from "../types";
import { StoreListItem } from "./StoreListItem";

export const StoreList: React.FC = () => {
  const toolOutput = useOpenAiGlobal("toolOutput");
  const initialStores = toolOutput ? (toolOutput.stores as Store[]) : [];

  const [stores, setStores] = React.useState<Store[]>(initialStores);

  React.useEffect(() => {
    if (toolOutput?.stores) {
      setStores(toolOutput.stores as Store[]);
    }
  }, [toolOutput]);

  return (
    <div className="bg-blue-50 p-4 rounded">
      <h1 className="text-2xl font-bold mb-4">Z Coffee Store List</h1>
      <div className="relative antialiased">
        <div className="overflow-x-auto overflow-y-hidden">
          <ul className="flex gap-4 items-stretch pr-4 py-1">
            {stores.map((store) => (
              <StoreListItem key={store.id} store={store} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
