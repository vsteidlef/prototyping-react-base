import DashboardIcon from '@mui/icons-material/Dashboard'
import DescriptionIcon from '@mui/icons-material/Description'
import BarChartIcon from '@mui/icons-material/BarChart'
import type { NavbarButtonItem } from '@/types/app'

// import { Group } from '@/consts/group'

export const NavbarButtonList: NavbarButtonItem[] = [
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    link: 'settings',
    // groups: [Group.User]
  },
  {
    text: 'Statements',
    icon: <DescriptionIcon />,
    link: 'statements'
  },
  {
    text: 'Reports',
    icon: <BarChartIcon />,
    link: 'reports'
  }
]
