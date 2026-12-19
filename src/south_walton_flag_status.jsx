import React from 'react';
import FlagStatusCard from './FlagStatusCard';

const SOUTH_WALTON_STATUS_URL =
  'https://raw.githubusercontent.com/PaulRosenthal/NW-Florida-Beach-Flags/main/flag-status/south-walton.txt';

function CurrentSouthWaltonFlagStatus({ refreshKey }) {
  return (
    <FlagStatusCard
      title="South Walton County"
      region="30A • Walton County, Florida"
      statusUrl={SOUTH_WALTON_STATUS_URL}
      refreshKey={refreshKey}
    />
  );
}

export default CurrentSouthWaltonFlagStatus;
