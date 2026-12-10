import React from 'react';
import SideMenuListItem from '../SideMenuListItem.private';
import { type SideMenuListProps } from './SideMenuList.types';
import { StyledList } from './SideMenuList.style';

const SideMenuList = ({ list, badgeVariant }: SideMenuListProps) => {
  /********************************************************************************************************************
   * Variable
   * ******************************************************************************************************************/

  const finalList = list.map((item) => ({
    ...item,
    icon: item.icon
      ? item.icon.replace(/[A-Z]/g, (letter, idx) => `${idx > 0 ? '_' : ''}${letter.toLowerCase()}`)
      : undefined,
  }));

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <StyledList>
      {finalList.map((info, idx) => (
        <SideMenuListItem key={idx} info={info} badgeVariant={badgeVariant} />
      ))}
    </StyledList>
  );
};

export default SideMenuList;
