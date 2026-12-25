import React from 'react';
import FlagStatusCard from './FlagStatusCard';

export const PCB_STATUS_URL =
  'https://raw.githubusercontent.com/PaulRosenthal/NW-Florida-Beach-Flags/main/flag-status/panama-city-beach.txt';

function CurrentPanamaCityBeachFlagStatus({ refreshKey }) {
  return (
    <FlagStatusCard
      title="Panama City Beach"
      region="Bay County, Florida"
      statusUrl={PCB_STATUS_URL}
      refreshKey={refreshKey}
    />
  );
}

export default CurrentPanamaCityBeachFlagStatus;
