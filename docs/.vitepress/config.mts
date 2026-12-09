import { defineConfig } from 'vitepress'
export default defineConfig({
 title: 'Megan McNeal', description: 'UX research portfolio and employer-informed career research.',
 base: process.env.SITE_BASE || '/Career-Research/', cleanUrls: false, appearance: false,
 head: [['meta', { name:'theme-color', content:'#0b0e10' }], ['link', { rel:'icon', type:'image/svg+xml', href:`${process.env.SITE_BASE || '/Career-Research/'}favicon-m-tan.svg` }]],
 themeConfig: {
  siteTitle: false,
  logo: { src: '/images/megan-handwriting-header-v2.png', alt: 'Megan McNeal' },
  logoLink: `${process.env.SITE_BASE || '/Career-Research/'}portfolio.html`,
  nav: [
   { text: 'Overview', link: '/portfolio' },
   { text: 'Research Projects', link: '/research-projects' },
   { text: 'Case Studies', link: '/case-studies' },
  ],
  outline:[2,2], sidebar:false,
  footer:{message:'Portfolio + Career Research',copyright:'Megan McNeal · HCI · Expected May 2028'}
 }
})
