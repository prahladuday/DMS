import React from 'react';
import TabsNavigation from './TabsNavigation';
import CustomBottomTabs from './CustomBottomTabs';
function Links(): React.JSX.Element {
  // No need for NavigationContainer here
  return (
    <CustomBottomTabs/>
  );
}

export default Links;
