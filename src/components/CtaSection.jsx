import React from 'react'

const CtaSection = () => {
  return <div className='container'>
    <section className="md:pb-20 md:pt-24 py-10 px-6 rounded-md text-center mx-auto bg-[url(src/assets/cta.jpg)] bg-no-repeat bg-cover">
      <h2 className="text-[32px] text-sm/9 md:text-[42px] md:text-sm/12 text-center mx-auto font-bold text-white mb-12 w-full md:max-w-230">
        Ready to get started to make smarter, faster, more strategic trading decisions?
      </h2>
      <a className="bg-[#5DD39E]  hover:bg-green-500 text-black text-[16px] font-semibold px-8 py-3.5 rounded transition-all">
        Get started now
      </a>
    </section>
  </div>
}

export default CtaSection