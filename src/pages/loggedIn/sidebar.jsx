import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { Box, Divider, Drawer, IconButton, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import DashboardCustomizeIcon from '@mui/icons-material/DashboardCustomize';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import BiotechIcon from '@mui/icons-material/Biotech';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';

const Sidebar = () => {
    const drawerWidth = 240;
    const logoutHandle = () => {
        localStorage.clear();
        window.location.href = '/';
    }
    const tab = parseInt(localStorage.getItem('tab'));
    const [mobileOpen, setMobileOpen] = useState(false)
    const [selectedTab, setSelectedTab] = useState(tab)
    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };
    const handleTabClick = (value) => {
        setSelectedTab(value);
        setMobileOpen(false);
        localStorage.setItem('tab', value);
    };
    const menuItems = [
        {
            id: 1, text: 'Dashboard', icon: <DashboardCustomizeIcon className={`${selectedTab === 1 ? 'text-white' : 'text-[#333333]'}`} />, link: '/dashbord'
        },
        {
            id: 2, text: 'Add new', icon: <BiotechIcon className={`${selectedTab === 2 ? 'text-white' : 'text-[#333333]'}`} />, link: '/dashbord/newtest'
        },
        {
            id: 3, text: 'Records', icon: <MonitorHeartIcon className={`${selectedTab === 3 ? 'text-white' : 'text-[#333333]'}`} />, link: '/dashbord/records'
        },
    ]
    const drawer = (<div>
        <Divider />
        {/* ${item.id === 11 && LicenceType !== 3 ? 'hidden' : ''} */}
        <List sx={{ padding: '0px' }}>
            {menuItems.map((item, index) => (
                <Link
                    to={item.link}>
                    <ListItem
                        // button
                        className={`${selectedTab === item.id ? 'bg-[#6788A1] text-white' : 'hover:bg-gray-200'}`}
                        key={item.text}
                        selected={selectedTab === item.id}
                        onClick={(event) => { handleTabClick(item.id, event, index); setMobileOpen(false) }}
                    >
                        <ListItemIcon
                        >
                            {/* <img src={item.icon} alt="" /> */}
                            {/* <DashboardCustomizeIcon/> */}
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText primary={item.text} />
                    </ListItem>
                    {/* <Divider /> */}
                </Link>
            ))}
        </List>
        <Divider />
    </div>)


    return (
        <div>
            <div className="flex">
                <div>
                    <Box
                        component="nav"
                        sx={{ width: { sm: drawerWidth }, flexShrink: { xs: 0 } }}
                    >
                        {/* <Hidden smUp implementation="css"> */}
                        <Drawer
                            labelStyle={{ fontFamily: 'Cairo_Regular' }}
                            variant="temporary"
                            anchor='left'
                            open={mobileOpen}
                            onClose={handleDrawerToggle}
                            ModalProps={{
                                keepMounted: true, // Better open performance on mobile.
                            }}
                            sx={{
                                display: { xs: 'block', sm: 'none' },
                                transition: 'width 0.3s ease-in-out',
                                '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, backgroundColor: '#E8EFF9', overflowX: 'hidden', transition: 'width 0.3s ease-in-out, transform 0.3s ease-in-out', },
                            }}
                        >
                            {drawer}
                        </Drawer>
                        {/* </Hidden> */}
                        {/* <Hidden xsDown implementation="css"> */}
                        <Drawer
                            variant="permanent"
                            sx={{
                                display: { xs: "none", sm: "block" },
                                transition: "width 0.25s ease-in-out",
                                "& .MuiDrawer-paper": {
                                    boxSizing: "border-box",
                                    width: drawerWidth,
                                    backgroundColor: "#E8EFF9",
                                    overflowX: "hidden",
                                    transition: "width 0.25s ease-in-out",
                                    right: "auto",
                                },
                            }}
                            open={!mobileOpen}
                        >
                            {drawer}
                        </Drawer>
                        {/* </Hidden> */}
                    </Box>
                </div>
                <div className="w-full">
                    <div className="bg-[#6788A1] w-full flex justify-between sm:justify-end px-5 py-1">
                        <div className={`sm:hidden z-10 mt-1`} onClick={handleDrawerToggle}>
                            {/* <img className="w-20" src={toggleIcon} alt="" /> */}
                            <IconButton
                        color="text-[#FFFFFF]"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon className='text-[#FFFFFF]'/>
                    </IconButton>
                        </div>
                        {/* Log out */}
                        <div className="text-white">
                            <span><AccountCircleIcon/> <span className="mr-2">{localStorage.getItem('name')}</span></span>
                            <button className="border p-2 rounded-[10px] bg-red-300 hover:bg-red-500" onClick={logoutHandle}><LogoutIcon/></button>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </div>
        </div>
    )
};
export default Sidebar;