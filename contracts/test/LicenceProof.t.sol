// SPDX-License-Identifier: MIT
pragma solidity 0.8.31;

import {Test} from "forge-std/Test.sol";
import {LicenceProof} from "../src/LicenceProof.sol";

contract LicenceProofTest is Test {
    LicenceProof public licenceProof;

    address public publisher = makeAddr("publisher");
    address public school = makeAddr("school");
    address public outsider = makeAddr("outsider");

    function setUp() public {
        vm.prank(publisher);
        licenceProof = new LicenceProof();
    }

    function test_OwnerIsPublisher() public view {
        assertEq(licenceProof.owner(), publisher);
    }

    function test_StartsWithNoLicences() public view {
        assertEq(licenceProof.licenceCount(), 0);
    }
}
