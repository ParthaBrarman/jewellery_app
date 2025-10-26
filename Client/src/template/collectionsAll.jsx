import React from 'react'
import ProductsService from '../Services/ProductsService';

export default function collectionsAll() {
  return <section className='pb-20'>
      <div className="">
        <ProductsService/>
      </div>
    </section>;
}
