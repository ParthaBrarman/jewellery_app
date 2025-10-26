import React, { useState } from 'react'
import { contactImg } from '../assets/images'
import CommonHeadingWrp from '../Snippets/CommonHeadingWrp'
import CommnParagraph from '../Snippets/CommnParagraph';

export default function CustomContactForm() {

  const [formdata, setFormdata] = useState({

  })

  return <section className="py-15">
      <div className="container">
        <div className="contact flex gap-10">
          <div className="mn_form_wrp w-1/1">
            <div className="top_text_wrp mb-6">
              <CommonHeadingWrp />
              <CommnParagraph />
            </div>
            <div className="form_wrp">
              <form>
                <div className="flds">
                  <label htmlFor="">Full Name*</label>
                  <input type="text" placeholder="Enter full name" />
                </div>
                <div className="flds">
                  <label htmlFor="">Email Address</label>
                  <input type="text" placeholder="Enter email address" />
                </div>
                <div className="flds">
                  <label htmlFor="">Phone Number</label>
                  <input type="text" placeholder="Enter phone number" />
                </div>
                <div className="flds">
                  <label htmlFor="">Message</label>
                  <textarea type="text" placeholder="Enter your message" />
                </div>
                <div className="">
                  <button className='btn'>Submit</button>
                </div>
              </form>
            </div>
          </div>
          <div className="img_wrp">
            <img src={contactImg} alt="conatct right image" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>;
}
