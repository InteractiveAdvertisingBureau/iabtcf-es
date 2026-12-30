import {RestrictionType} from '@iabtechlabtcf/core';

export interface Restrictions {

  [purposeOrFeatureId: string]: {
    [vendorId: string]: RestrictionType;
  } | string;

}

export const RestrictionPurposeFeatureCategories = [
  'purpose',
  'specialPurpose',
  'feature',
  'specialFeature',
];

export enum restrictionBounds {
  reservedRangeStart = 0b010000,
  featureRangeStart = 0b100000,
  nextAvailFeatureId = 0b100101,
  specialFeatureRangeStart = 0b110000,
  nextAvailFeatureIdSpecialFeatureId = 0b110011
}
