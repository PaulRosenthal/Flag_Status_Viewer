import React from 'react';
import FlagStatusCard from './FlagStatusCard';
import { PCB_STATUS_URL } from './panama_city_beach_flag_status';

const DESTIN_STATUS_URL = PCB_STATUS_URL.replace(
  'panama-city-beach.txt',
  'destin.txt'
);

function CurrentDestinFlagStatus({ refreshKey }) {
  return (
    <FlagStatusCard
      title="Destin"
      region="Okaloosa County, Florida"
      statusUrl={DESTIN_STATUS_URL}
      refreshKey={refreshKey}
    />
  );
}

export default CurrentDestinFlagStatus;
