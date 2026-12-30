import {IdBoolTuple, PurposeRestriction, PurposeRestrictionVector, Vector} from '@iabtechlabtcf/core';
import {Restrictions, RestrictionPurposeFeatureCategories, restrictionBounds} from './Restrictions.js';
import {TCData} from './TCData.js';

/**
 * InAppTCData response builder
 */
export class InAppTCData extends TCData {

  public constructor(vendorIds?: number[]) {

    super(vendorIds);
    delete this.outOfBand;

  }

  /**
   * Creates a string bit field with a value for each id where each value is '1' if its id is in the passed in vector
   * @override
   * @param {Vector} vector
   * @return {string}
   */
  protected createVectorField(vector: Vector): string {

    return [...vector].reduce<string>((str: string, tpl: IdBoolTuple): string => {

      str += tpl[1] ? '1' : '0';
      return str;

    }, '');

  }

  /**
   * Creates a restrictions object given a PurposeRestrictionVector
   * @override
   * @param {PurposeRestrictionVector} purpRestrictions
   * @return {Restrictions}
   */
  protected createRestrictions(purpRestrictions: PurposeRestrictionVector): Restrictions {

    const retr = {};

    if (purpRestrictions.numRestrictions > 0) {

      const maxVendorId = purpRestrictions.getMaxVendorId();

      /**
       * First create a string of empty values for each purpose that is long
       * enough to contain up to the max vendor id
       */
      purpRestrictions.getRestrictions().forEach((pRestrict: PurposeRestriction): void => {

        if (pRestrict.purposeId < restrictionBounds.reservedRangeStart) {

          retr[pRestrict.purposeId.toString()] = '_'.repeat(maxVendorId);

        } else if (pRestrict.purposeId > restrictionBounds.featureRangeStart && pRestrict.purposeId < restrictionBounds.nextAvailFeatureId) { // features

          retr[RestrictionPurposeFeatureCategories[2] + ':' + (pRestrict.purposeId - restrictionBounds.featureRangeStart).toString()] = '_'.repeat(maxVendorId);

        } else if (pRestrict.purposeId > restrictionBounds.specialFeatureRangeStart && pRestrict.purposeId < restrictionBounds.nextAvailFeatureIdSpecialFeatureId) { // specialFeatures

          retr[RestrictionPurposeFeatureCategories[3] + ':' + (pRestrict.purposeId - restrictionBounds.specialFeatureRangeStart).toString()] = '_'.repeat(maxVendorId);

        }

      });

      /**
       * go through all of the vendor ids and insert their restriction type
       * number at the index of their vendor id on the purposeID string
       */
      for (let i = 0; i < maxVendorId; i++) {

        // offset by one
        const vendorId = i + 1;

        // Gets a list of purpose restrictions for this vendor
        purpRestrictions.getRestrictions(vendorId).forEach((pRestrict: PurposeRestriction): void => {

          const strType = pRestrict.restrictionType.toString();

          let strPurpId = '';

          if (pRestrict.purposeId < restrictionBounds.reservedRangeStart) {

            strPurpId = pRestrict.purposeId.toString();

          } else if (pRestrict.purposeId > restrictionBounds.featureRangeStart && pRestrict.purposeId < restrictionBounds.nextAvailFeatureId) { // features

            strPurpId = RestrictionPurposeFeatureCategories[2] + ':' + (pRestrict.purposeId - restrictionBounds.featureRangeStart).toString();

          } else if (pRestrict.purposeId > restrictionBounds.specialFeatureRangeStart && pRestrict.purposeId < restrictionBounds.nextAvailFeatureIdSpecialFeatureId) { // specialFeatures

            strPurpId = RestrictionPurposeFeatureCategories[3] + ':' + (pRestrict.purposeId - restrictionBounds.specialFeatureRangeStart).toString();

          }

          // insert the restriction type at the index of the vendor ID
          const firstPart = retr[strPurpId].substr(0, i);
          const lastPart = retr[strPurpId].substr(i + 1);
          retr[strPurpId] = firstPart + strType + lastPart;

        });

      }

    }

    return retr;

  };

}
