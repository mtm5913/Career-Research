import { defineConfig } from 'vitepress'
export default defineConfig({
 title: 'Megan McNeal', description: 'UX research portfolio and employer-informed career research.',
 base: process.env.SITE_BASE || '/Career-Research/', cleanUrls: false, appearance: false,
 head: [['meta', { name:'theme-color', content:'#f7f4ec' }]],
 themeConfig: {
  siteTitle: false,
  logo: { src: '/images/megan-mcneal-handwriting.png', alt: 'Megan McNeal' },
  logoLink: `${process.env.SITE_BASE || '/Career-Research/'}portfolio.html`,
  nav: [{text:'Portfolio',link:'/portfolio'},{text:'Career Research',link:'/overview'}],
  outline:[2,2], sidebar:false,
  footer:{message:'Portfolio + Career Research',copyright:'Megan McNeal · HCI · Expected May 2028'}
 }
})
