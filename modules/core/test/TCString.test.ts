import {expect} from 'chai';
import {TCString, TCModel} from '../src';
import {Segment, Vector} from '../src/model';
import {Base64Url, BitLength, IntEncoder} from '../src/encoder';
import {DecodingError, EncodingError} from '../src/errors';
import {TCModelFactory} from '@iabtechlabtcf/testing';

describe('TCString', (): void => {

  const getTCModel = (withoutGVL = false): TCModel => {

    let tcModel: TCModel;

    if (withoutGVL) {

      tcModel = TCModelFactory.noGVL() as unknown as TCModel;

    } else {

      tcModel = TCModelFactory.withGVL() as unknown as TCModel;

    }

    return tcModel;

  };

  it('should throw an encoding error if no GVL is set', (): void => {

    const doEncode = (): void => {

      TCString.encode(getTCModel(true));

    };

    expect(doEncode, 'encode').to.throw();

  });

  it('should unset purposeLegitimateInterests 1, 3, 4, 5 & 6 if it is set', (): void => {

    const tcModel = getTCModel();
    tcModel.purposeLegitimateInterests.set([1, 3, 4, 5, 6]);

    expect(tcModel.purposeLegitimateInterests.has(1), 'purposeLegitimateInterests.has(1)').to.be.true;
    expect(tcModel.purposeLegitimateInterests.has(3), 'purposeLegitimateInterests.has(3)').to.be.true;
    expect(tcModel.purposeLegitimateInterests.has(4), 'purposeLegitimateInterests.has(4)').to.be.true;
    expect(tcModel.purposeLegitimateInterests.has(5), 'purposeLegitimateInterests.has(5)').to.be.true;
    expect(tcModel.purposeLegitimateInterests.has(6), 'purposeLegitimateInterests.has(6)').to.be.true;

    const encodedString = TCString.encode(tcModel);
    const newModel = TCString.decode(encodedString);

    expect(newModel.purposeLegitimateInterests.has(1), 'newModel.purposeLegitimateInterests.has(1)').to.be.false;
    expect(newModel.purposeLegitimateInterests.has(3), 'newModel.purposeLegitimateInterests.has(3)').to.be.false;
    expect(newModel.purposeLegitimateInterests.has(4), 'newModel.purposeLegitimateInterests.has(4)').to.be.false;
    expect(newModel.purposeLegitimateInterests.has(5), 'newModel.purposeLegitimateInterests.has(5)').to.be.false;
    expect(newModel.purposeLegitimateInterests.has(6), 'newModel.purposeLegitimateInterests.has(6)').to.be.false;

  });

  it('should unset vendorsDisclosed', (): void => {

    const tcModel = getTCModel();

    tcModel.vendorsDisclosed.empty();
    tcModel.unsetAllVendorsDisclosed();
    tcModel.isServiceSpecific = true;
    tcModel.supportOOB = false;
    tcModel.publisherCountryCode = 'DE';

    const encodedString = TCString.encode(tcModel);
    const newModel = TCString.decode(encodedString);

    const vIds: number[] = Object.keys(tcModel.gvl.vendors).map((vId: string): number => parseInt(vId, 10));

    vIds.forEach((vendorId: number): void => {

      expect(newModel.vendorsDisclosed.has(vendorId), `newModel.vendorsDisclosed.has(${vendorId})`).to.be.false;
      expect(tcModel.vendorsDisclosed.has(vendorId), `tcModel.vendorsDisclosed.has(${vendorId})`).to.be.false;

    });

  });

  it('should set vendorsDisclosed to all vendors in the GVL', (): void => {

    const tcModel = getTCModel();

    tcModel.vendorsDisclosed.empty();
    tcModel.setAllVendorsDisclosed();
    tcModel.isServiceSpecific = true;

    const encodedString = TCString.encode(tcModel);
    const newModel = TCString.decode(encodedString);

    const vIds: number[] = Object.keys(tcModel.gvl.vendors).map((vId: string): number => parseInt(vId, 10));

    vIds.forEach((vendorId: number): void => {

      expect(newModel.vendorsDisclosed.has(vendorId), `newModel.vendorsDisclosed.has(${vendorId})`).to.be.true;
      expect(tcModel.vendorsDisclosed.has(vendorId), `tcModel.vendorsDisclosed.has(${vendorId})`).to.be.true;

    });

  });

  it('should produce only a publisherTC segment if the encoding option is passed', (): void => {

    const tcModel = getTCModel();

    const encodedString = TCString.encode(tcModel, {
      segments: [Segment.PUBLISHER_TC],
    });

    expect(~encodedString.indexOf('.'), '~encodedString.indexOf(".")').to.equal(0);

    const newModel = TCString.decode(encodedString);
    expect(newModel.vendorConsents.size, 'vendorConsents.size').to.equal(0);
    expect(newModel.vendorLegitimateInterests.size, 'vendorLegitimateInterests.size').to.equal(0);
    expect(newModel.purposeConsents.size, 'purposeConsents.size').to.equal(0);
    expect(newModel.purposeLegitimateInterests.size, 'purposeLegitimateInterests.size').to.equal(0);

    tcModel.publisherConsents.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherConsents.has(id), `publisherConsents.has(${id})`).to.equal(value);

    });

    tcModel.publisherLegitimateInterests.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherLegitimateInterests.has(id), `publisherLegitimateInterests.has(${id})`).to.equal(value);

    });

    tcModel.publisherCustomConsents.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherCustomConsents.has(id), `publisherCustomConsents.has(${id})`).to.equal(value);

    });

    tcModel.publisherCustomLegitimateInterests.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherCustomLegitimateInterests.has(id), `publisherCustomLegitimateInterests.has(${id})`).to.equal(value);

    });

  });

  // The next tests require that we use GVL tcf ver 2 and gvl version 51. If we update the tests to a newer GVL
  // this test and the test against specific vendors that only set special purposes or only purposes and special
  // purposes will need to be updated.
  it('should use vendor list tcf ver 2 and gvl version 51', (): void => {

    const gvl = getTCModel().gvl;

    expect(gvl.gvlSpecificationVersion, `gvl.gvlSpecificationVersion === 2`).to.equal(2);
    expect(gvl.vendorListVersion, `gvl.vendorListVersion == 51`).to.equal(51);

  });

  it('should add a segment to a model on decode if a model is passed in', (): void => {

    const tcModel = getTCModel();
    const gvl = tcModel.gvl;
    const publisherTC = TCString.encode(tcModel, {
      segments: [Segment.PUBLISHER_TC],
    });
    const core = TCString.encode(tcModel, {
      segments: [Segment.CORE],
    });
    const newModel = new TCModel();

    TCString.decode(core, newModel);

    tcModel.vendorConsents.forEach((value: boolean, id: number): void => {

      const vendor = gvl.vendors[id];

      if (!vendor || (value && vendor.purposes.length === 0)) {

        expect(newModel.vendorConsents.has(id), `vendorConsents.has(${id})`).to.be.false;

      } else {

        expect(newModel.vendorConsents.has(id), `vendorConsents.has(${id})`).to.equal(value);

      }

    });

    tcModel.vendorLegitimateInterests.forEach((value: boolean, id: number): void => {

      const vendor = gvl.vendors[id];

      if (!vendor || (value && vendor.legIntPurposes.length === 0)) {

        expect(newModel.vendorLegitimateInterests.has(id), `vendorLegitimateInterests.has(${id})`).to.be.false;

      } else {

        expect(newModel.vendorLegitimateInterests.has(id), `vendorLegitimateInterests.has(${id})`).to.equal(value);

      }

    });

    tcModel.purposeConsents.forEach((value: boolean, id: number): void => {

      expect(newModel.purposeConsents.has(id), `purposeConsents.has(${id})`).to.equal(value);

    });

    // use case: vendor has at least one special purpose but NO purposes declared. Using tcModel.vendorConsents.set() should not
    // set the purpose bit (using id 278, 415, 484 (GVL v51) as an example)
    tcModel.purposeConsents.set([278, 415, 484]);
    const encodedString = TCString.encode(tcModel);
    const newModel2 = TCString.decode(encodedString);

    newModel2.purposeConsents.forEach((value: boolean, id: number): void => {

      if ( id === 278 || id === 415 || id === 484 ) {

        expect(newModel2.purposeConsents.has(id), `specialPurposeButNoPurposeConsent.has(${id})`).to.equal(false);

      }

    });

    tcModel.purposeLegitimateInterests.forEach((value: boolean, id: number): void => {

      if ( (id === 1 || id >= 3 && id <= 6) && value ) {

        // id 1, 3, 4, 5 & 6 gets unset on encoding for legitimate interests

        expect(newModel.purposeLegitimateInterests.has(id), `purposeLegitimateInterests.has(${id})`).to.be.false;

      } else {

        expect(newModel.purposeLegitimateInterests.has(id), `purposeLegitimateInterests.has(${id})`).to.equal(value);

      }

    });

    tcModel.vendorLegitimateInterests.forEach((value: boolean, id: number): void => {

      // gvl spec ver 2, gvl ver 51: vendor ids 415, 612 and 615 have special purposes only declared. LI should remain false

      if ( (id === 415 || id === 612 || id === 615 ) && value ) {

        expect(newModel.vendorLegitimateInterests.has(id), `vendorLegitimateInterestsForSpecialPurpose.has(${id})`).to.be.false;

      }

    });

    TCString.decode(publisherTC, newModel);

    tcModel.publisherConsents.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherConsents.has(id), `publisherConsents.has(${id})`).to.equal(value);

    });

    tcModel.publisherLegitimateInterests.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherLegitimateInterests.has(id), `publisherLegitimateInterests.has(${id})`).to.equal(value);

    });

    tcModel.publisherCustomConsents.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherCustomConsents.has(id), `publisherCustomConsents.has(${id})`).to.equal(value);

    });

    tcModel.publisherCustomLegitimateInterests.forEach((value: boolean, id: number): void => {

      expect(newModel.publisherCustomLegitimateInterests.has(id), `publisherCustomLegitimateInterests.has(${id})`).to.equal(value);

    });

  });

  describe('repeated segments', (): void => {

    const encodeSegment = (segment: Segment): string => TCString.encode(getTCModel(), {segments: [segment]});

    it('should decode a core segment followed by one segment of each other type', (): void => {

      const [core, vendorsDisclosed, vendorsAllowed, publisherTC] = [Segment.CORE, Segment.VENDORS_DISCLOSED, Segment.VENDORS_ALLOWED, Segment.PUBLISHER_TC].map(encodeSegment);
      const decoded = TCString.decode([core, vendorsDisclosed, vendorsAllowed, publisherTC].join('.'));

      const expectSameIds = (field: string, actual: Vector, expected: Vector): void => {

        expect(expected.size, `${field} in its own segment`).to.be.above(0);
        expect(Array.from(actual.values()), field).to.deep.equal(Array.from(expected.values()));

      };

      expectSameIds('vendorConsents', decoded.vendorConsents, TCString.decode(core).vendorConsents);
      expectSameIds('vendorsDisclosed', decoded.vendorsDisclosed, TCString.decode(vendorsDisclosed).vendorsDisclosed);
      expectSameIds('vendorsAllowed', decoded.vendorsAllowed, TCString.decode(vendorsAllowed).vendorsAllowed);
      expectSameIds('publisherConsents', decoded.publisherConsents, TCString.decode(publisherTC).publisherConsents);

    });

    it('should throw an EncodingError when asked to encode a segment twice', (): void => {

      const segments = [Segment.CORE, Segment.VENDORS_DISCLOSED, Segment.VENDORS_DISCLOSED];

      expect((): string => TCString.encode(getTCModel(), {segments})).to.throw(EncodingError, 'Duplicate vendorsDisclosed segment');

    });

    it('should throw a DecodingError for a repeated core segment', (): void => {

      const core = encodeSegment(Segment.CORE);

      expect((): TCModel => TCString.decode(`${core}.${core}`)).to.throw(DecodingError, 'Duplicate core segment');

    });

    it('should throw a DecodingError for a repeated vendorsDisclosed segment', (): void => {

      const core = encodeSegment(Segment.CORE);
      const vendorsDisclosed = encodeSegment(Segment.VENDORS_DISCLOSED);

      expect((): TCModel => TCString.decode(`${core}.${vendorsDisclosed}.${vendorsDisclosed}`)).to.throw(DecodingError, 'Duplicate vendorsDisclosed segment');

    });

    it('should leave a passed-in model unchanged when a segment repeats', (): void => {

      const core = encodeSegment(Segment.CORE);
      const vendorsDisclosed = encodeSegment(Segment.VENDORS_DISCLOSED);
      const tcModel = new TCModel();

      expect(TCString.decode(core).vendorConsents.size, 'vendor consents in the core segment').to.be.above(0);
      expect((): TCModel => TCString.decode(`${core}.${vendorsDisclosed}.${vendorsDisclosed}`, tcModel)).to.throw(DecodingError);
      expect(tcModel.vendorConsents.size).to.equal(0);
      expect(tcModel.vendorsDisclosed.size).to.equal(0);

    });

    it('should throw a DecodingError for an unknown segment type before decoding any segment', (): void => {

      const core = encodeSegment(Segment.CORE);
      const segmentType4 = Base64Url.encode(IntEncoder.encode(4, BitLength.segmentType));
      const tcModel = new TCModel();

      expect(TCString.decode(core).vendorConsents.size, 'vendor consents in the core segment').to.be.above(0);
      expect((): TCModel => TCString.decode(`${core}.${segmentType4}`, tcModel)).to.throw(DecodingError, 'Unknown segment type 4');
      expect(tcModel.vendorConsents.size).to.equal(0);

    });

  });

});
