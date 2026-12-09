import DefaultTheme from 'vitepress/theme'
import ResearchHome from './ResearchHome.vue'
import JobExplorer from './JobExplorer.vue'
import LegacyRedirect from './LegacyRedirect.vue'
import PageSections from './PageSections.vue'
import PortfolioIntro from './PortfolioIntro.vue'
import PortfolioExperience from './PortfolioExperience.vue'
import './style.css'
export default { extends: DefaultTheme, enhanceApp({app}) { app.component('PortfolioExperience',PortfolioExperience); app.component('LegacyRedirect',LegacyRedirect); app.component('PageSections',PageSections); app.component('PortfolioIntro',PortfolioIntro); app.component('ResearchHome',ResearchHome); app.component('JobExplorer',JobExplorer) } }
