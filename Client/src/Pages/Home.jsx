import React, { lazy, Suspense } from 'react'
import { Banner } from '../Components/Banner'
import OurProductCategories from '../Components/OurProductCategories'
import ProductList from '../Components/ProductList';
import WhyChooseUs from '../Components/WhyChooseUs';
import Brands from '../Components/Brands';
import Processing from '../Components/Processing';
import Categorys from '../Snippets/Categorys';

const Faq = lazy(() => import('../Components/Faq'));

export default function Home() {
  return <div>
      <Banner />
      <Categorys/>
      <ProductList/>
      <OurProductCategories />
      <Processing/>
      <Brands/>
      <Suspense fallback={<div className='text-center'>Loading FAQ.....</div>}>
        <Faq />
      </Suspense>
      <WhyChooseUs />
    </div>;
}

