import React, { useMemo, useState } from 'react';
import { Icon, Badge, Collapse, Box } from '@mui/material';
import { useLocation, useNavigate } from 'react-router';
import { type SideMenuListItemProps } from './SideMenuListItem.types';
import {
  StyledExpandMore,
  StyledListItemButton,
  StyledListItemIcon,
  StyledListItemText,
} from './SideMenuListItem.style';
import { useChange } from '../../@common';
import classNames from 'classnames';

const SideMenuListItem = ({ info, badgeVariant, isSubItem }: SideMenuListItemProps) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const location = useLocation();
  const navigate = useNavigate();

  /********************************************************************************************************************
   * State
   * ******************************************************************************************************************/

  const [isExpandable, setIsExpandable] = useState<boolean>(false);
  const [isExpand, setIsExpand] = useState<boolean>(false);

  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const selected = isExpandable ? false : info.uri === location.pathname;

  /********************************************************************************************************************
   * Memo
   * ******************************************************************************************************************/

  const subItemSelected = useMemo(() => {
    if (info.items) {
      return info.items.some((item) => item.uri === location.pathname);
    }
    return false;
  }, [info.items, location.pathname]);

  const defaultClassName = useMemo(
    () => classNames(selected && 'selected', subItemSelected && 'sub-item-selected', isSubItem && 'is-sub-item'),
    [selected, subItemSelected, isSubItem]
  );

  /********************************************************************************************************************
   * Effect
   * ******************************************************************************************************************/

  useChange(info, () => {
    setIsExpandable(!!info.items && info.items.length > 0);

    if (info.items && info.items.find((info) => location.pathname === info.uri)) {
      setIsExpand(true);
    }
  });

  useChange(location.pathname, () => {
    if (isExpandable && isExpand != null) {
      if (info.uri !== location.pathname) {
        if (info.items && !info.items.find((info) => location.pathname === info.uri)) {
          if (isExpand) {
            setIsExpand(false);
          }
        }
      }
    }
    if (isExpandable && !isExpand) {
      if (info.items && info.items.find((info) => location.pathname === info.uri)) {
        setIsExpand(true);
      }
    }
  });

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <>
      <StyledListItemButton
        className={defaultClassName}
        onClick={isExpandable ? () => setIsExpand((old) => !old) : () => info.uri && navigate(info.uri)}
        selected={selected}
      >
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%', gap: 1.1 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              width: '18px',
            }}
          >
            <StyledListItemIcon className={defaultClassName}>
              {info.icon ? (
                <Icon fontSize='small'>{info.icon}</Icon>
              ) : (
                <Icon fontSize='inherit'>fiber_manual_record</Icon>
              )}
            </StyledListItemIcon>
          </Box>
          <StyledListItemText className={defaultClassName} sx={{ flex: 1 }}>
            {info.badge ? (
              <Badge
                badgeContent={info.badge}
                color='error'
                variant={badgeVariant !== undefined ? badgeVariant : info.badgeVariant}
                anchorOrigin={{ horizontal: 'left', vertical: 'top' }}
                slotProps={{
                  badge: { style: { left: '100%', top: '50%', transform: 'scale(.8) translate(10px, -50%)' } },
                }}
              >
                <div>{info.name}</div>
              </Badge>
            ) : (
              info.name
            )}
          </StyledListItemText>

          {isExpandable && (
            <StyledExpandMore
              className={defaultClassName}
              sx={{
                animation: `${isExpand ? 'open' : 'close'} 0.1s linear`,
                transform: `rotate(${isExpand ? 180 : 0}deg)`,
              }}
            />
          )}
        </Box>
      </StyledListItemButton>
      {isExpandable && (
        <Collapse in={isExpand}>
          {info.items &&
            info.items.map((subInfo, idx) => (
              <SideMenuListItem key={idx} badgeVariant={badgeVariant} info={subInfo} isSubItem />
            ))}
        </Collapse>
      )}
    </>
  );
};

export default SideMenuListItem;
