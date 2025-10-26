import React, { useEffect, useState } from 'react'

export default function Toaster() {
    const [toaster, setToaster] = useState(null);
    const toasterFuc = (message) => {
        setToaster(message);

        setTimeout(() => {
            setToaster(null);
        }, 3000);
    };
    useEffect(() => {
        toasterFuc();
    },[]);
    return <div className="mn_toaster">
        <div className="toaster_wrp">
            {toaster && <div>{ toaster}</div>}
        </div>
      </div>;
}
