import React, { useState } from 'react';
import { Toolbar, IconButton, Typography, Box, styled, AppBar, Drawer } from '@mui/material';
import { useLocation } from 'react-router';
import { Menu as MenuIcon } from '@mui/icons-material';
import SideMenu from './SideMenu.private';
import Title from './Title.private';
import { type DefaultLayoutProps as Props, type MenuItem } from './DefaultLayout.types';
import { useChange } from '../@common';

const SIDE_MENU_WIDTH = 240;
const SCREENS = ['xs', 'sm', 'md', 'lg', 'xl'];

const _getNextScreen = (screen: 'xs' | 'sm' | 'md' | 'lg'): 'sm' | 'md' | 'lg' | 'xl' => {
  if (screen === 'xs') return 'sm';
  else if (screen === 'sm') return 'md';
  else if (screen === 'md') return 'lg';
  else return 'xl';
};

const DefaultLayout = ({
  children,
  logo,
  badgeVariant,
  menu,
  menuHideScreen = 'sm',
  appBarTitle,
  appBarControl,
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const location = useLocation();

  /********************************************************************************************************************
   * Function
   * ******************************************************************************************************************/

  const getMenuTitles = (m?: MenuItem[]) => {
    const menuTitles: MenuTitleMap = {};
    if (m) {
      m.forEach((info) => {
        if ((info.uri == null || info.uri === '') && info.items && info.items.length > 0) {
          info.items.map((subInfo) => {
            menuTitles[subInfo.uri] = { name: subInfo.name, parentName: info.name, parentIcon: info.icon };
          });
        } else if (info.uri) {
          menuTitles[info.uri] = { name: info.name, icon: info.icon };
        }
      });
    }
    return menuTitles;
  };

  /********************************************************************************************************************
   * State
   * ******************************************************************************************************************/

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [menuTitles, setMenuTitles] = useState<MenuTitleMap>(getMenuTitles(menu));

  /********************************************************************************************************************
   * Changed
   * ******************************************************************************************************************/

  /** 경로 변경 시 모바일 메뉴 닫기 */
  useChange(location.pathname, () => setIsMobileOpen(false), true);

  useChange(menu, () => setMenuTitles(getMenuTitles(menu)), true);

  /********************************************************************************************************************
   * Function
   * ******************************************************************************************************************/

  const toggleIsMobileOpen = () => {
    setIsMobileOpen((isMobileOpen) => !isMobileOpen);
  };

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const sideMenuTemporaryDrawerSx: Props['sx'] = (() => {
    return {
      display: SCREENS.reduce<{ found: boolean; display: Record<string, string> }>(
        (acc, screen) => {
          if (screen === menuHideScreen) {
            acc.found = true;
            acc.display[screen] = 'block';
          } else {
            acc.display[screen] = acc.found ? 'none' : 'block';
          }
          return acc;
        },
        { found: false, display: {} }
      ).display,
    };
  })();

  const sideMenuPermanentDrawerSx: Props['sx'] = (() => {
    return {
      display: SCREENS.reduce<{ found: boolean; display: Record<string, string> }>(
        (acc, screen) => {
          if (screen === menuHideScreen) {
            acc.found = true;
            acc.display[screen] = 'none';
          } else {
            acc.display[screen] = acc.found ? 'block' : 'none';
          }
          return acc;
        },
        { found: false, display: {} }
      ).display,
    };
  })();

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const nextMenuScreen = _getNextScreen(menuHideScreen);

  const appBarSx: Required<Props['sx']> = {
    width: { [nextMenuScreen]: `calc(100% - ${SIDE_MENU_WIDTH}px)` },
    ml: { [nextMenuScreen]: `${SIDE_MENU_WIDTH}px` },
  };

  const appBarIconButtonSx: Required<Props['sx']> = { mr: 2, display: { [nextMenuScreen]: 'none' } };

  const sideMenuContainerBoxSx: Required<Props['sx']> = {
    width: { [nextMenuScreen]: SIDE_MENU_WIDTH },
    flexShrink: { [nextMenuScreen]: 0 },
  };

  const mainBoxSx: Required<Props['sx']> = {
    width: { [nextMenuScreen]: `calc(100% - ${SIDE_MENU_WIDTH}px)` },
    flexGrow: 1,
    p: 2,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const titleData = menuTitles[location.pathname];

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <StyledContainerBox>
      <StyledAppBar position='fixed' elevation={0} sx={appBarSx}>
        <Toolbar>
          <IconButton
            color='inherit'
            aria-label='open drawer'
            edge='start'
            onClick={toggleIsMobileOpen}
            sx={appBarIconButtonSx}
          >
            <MenuIcon />
          </IconButton>
          {appBarTitle ? (
            <Box sx={{ flexGrow: 1 }}>{appBarTitle}</Box>
          ) : (
            <Typography variant='h6' noWrap component='div' sx={{ flexGrow: 1 }}>
              {titleData && (
                <Title
                  title={titleData.name}
                  icon={titleData.icon}
                  headTitle={titleData.parentName}
                  headIcon={titleData.parentIcon}
                />
              )}
            </Typography>
          )}
          {appBarControl}
        </Toolbar>
      </StyledAppBar>
      <Box component='nav' aria-label='mailbox folders' sx={sideMenuContainerBoxSx}>
        <StyledSideMenuTemporaryDrawer
          variant='temporary'
          open={isMobileOpen}
          onClose={toggleIsMobileOpen}
          sx={sideMenuTemporaryDrawerSx}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
        >
          {menu && <SideMenu logo={logo} badgeVariant={badgeVariant} list={menu} />}
        </StyledSideMenuTemporaryDrawer>
        <StyledSideMenuPermanentDrawer variant='permanent' open sx={sideMenuPermanentDrawerSx}>
          {menu && <SideMenu logo={logo} badgeVariant={badgeVariant} list={menu} />}
        </StyledSideMenuPermanentDrawer>
      </Box>
      <Box component='main' sx={mainBoxSx}>
        <Toolbar />
        <StyledMainContentDiv>{children}</StyledMainContentDiv>
      </Box>
    </StyledContainerBox>
  );
};

export default DefaultLayout;

/********************************************************************************************************************
 * Types
 * ******************************************************************************************************************/

interface MenuTitle {
  name: string;
  icon?: string;
  parentName?: string;
  parentIcon?: string;
}

interface MenuTitleMap {
  [key: string]: MenuTitle;
}

/********************************************************************************************************************
 * Styled Components
 * ******************************************************************************************************************/

const StyledContainerBox = styled(Box)`
  display: flex;
  height: 100%;
`;

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backdropFilter: 'blur(20px)',
  backgroundColor: 'rgba(255, 255, 255, 0.7)',
  color: theme.palette.text.primary,
  boxShadow: `
    rgba(0, 0, 0, 0) 0px 0px 0px 0px,
    rgba(0, 0, 0, 0) 0px 0px 0px 0px,
    rgba(0, 0, 0, 0) 0px 0px 0px 0px,
    rgba(0, 0, 0, 0) 0px 0px 0px 0px,
    rgba(0, 0, 0, 0.1) 0px 1px 3px 0px,
    rgba(0, 0, 0, 0.1) 0px 1px 2px -1px
  `,
}));

const StyledSideMenuTemporaryDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': { boxSizing: 'border-box', width: SIDE_MENU_WIDTH },
}));

const StyledSideMenuPermanentDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    boxSizing: 'border-box',
    width: SIDE_MENU_WIDTH,
    borderRight: '1px solid #e5e5e5',
  },
}));

const StyledMainContentDiv = styled('div')`
  display: flex;
  flex-direction: column;
  flex: 1;
`;
