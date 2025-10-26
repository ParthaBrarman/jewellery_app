import React, { lazy } from 'react'
const Faq = lazy(() => import('../Components/Faq'));

export default function Faqs() {
  return <div className="pt-15">
      <Faq />
    </div>;
}
