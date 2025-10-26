import { useState } from "react";

export default function Settings() {
    const [active, setActive] = useState(false);
    return <section>
        <div className="container">
          <div className="settings_card_wrp grid grid-cols-4 gap-2">
            <div className="settings_card border p-5 flex items-center gap-4">
              <div className={`w-[30px] h-[30px] border-1 ${active ? "bg-red-500" : ""}`} onClick={e => setActive(true)} />
              grid 1
            </div>
            <div className="settings_card border p-5 flex items-center gap-4">
              <div className={`w-[30px] h-[30px] border-1 ${active ? "bg-red-500" : ""}`} onClick={e => setActive(true)} />
              grid2
            </div>
            <div className="settings_card border p-5 flex items-center gap-4">
              <div className="w-[30px] h-[30px] border-1" />
              grid2
            </div>
            <div className="settings_card border p-5 flex items-center gap-4">
              <div className="w-[30px] h-[30px] border-1" />
              grid2
            </div>
          </div>
        </div>
      </section>;
}