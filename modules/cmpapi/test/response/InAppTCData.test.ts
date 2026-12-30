import {CmpApiModel} from '../../src/CmpApiModel';
import {TestUtils} from '../TestUtils';
import {TCModelFactory, makeRandomInt, makeRandomIntArray} from '@iabtechlabtcf/testing';
import {PurposeRestriction, TCString} from '@iabtechlabtcf/core';

describe('response->InAppTCData', (): void => {

  it('should create a InAppTCData based on the TCModel with unrestricted vendors', (): void => {

    CmpApiModel.gdprApplies = true;
    CmpApiModel.tcModel = TCModelFactory.withGVL();
    CmpApiModel.tcString = TCString.encode(CmpApiModel.tcModel);

    TestUtils.inAppTCDataToTCModel();

  });

  it('should create a InAppTCData based on the TCModel with vendors', (): void => {

    CmpApiModel.gdprApplies = true;
    CmpApiModel.tcModel = TCModelFactory.withGVL();
    CmpApiModel.tcString = TCString.encode(CmpApiModel.tcModel);

    TestUtils.inAppTCDataToTCModel(makeRandomIntArray(1, 25, 10));

  });

  it('should encode purpose restrictions', (): void => {

    const tcModel = TCModelFactory.withGVL();
    const vendorLength = tcModel.vendorConsents.size;

    for (let i =1; i <= vendorLength; i++) {

      if (i % 20 === 0) {

        tcModel.publisherRestrictions.add(i, new PurposeRestriction(35, 0));

      } else if (i % 30 === 0) {

        tcModel.publisherRestrictions.add(i, new PurposeRestriction(50, 0));

      } else {

        tcModel.publisherRestrictions.add(i, new PurposeRestriction(makeRandomInt(1, 12), makeRandomInt(0, 2)));

      }

    }

    CmpApiModel.gdprApplies = true;
    CmpApiModel.tcModel = tcModel;
    CmpApiModel.tcString = TCString.encode(CmpApiModel.tcModel);

    TestUtils.inAppTCDataToTCModel();

  });

});
