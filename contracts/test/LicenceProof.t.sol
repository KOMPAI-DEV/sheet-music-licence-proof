// SPDX-License-Identifier: MIT
pragma solidity 0.8.31;

import {Test} from "forge-std/Test.sol";
import {LicenceProof} from "../src/LicenceProof.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract LicenceProofTest is Test {
    LicenceProof public licenceProof;

    address public publisher = makeAddr("publisher");
    address public school = makeAddr("school");
    address public outsider = makeAddr("outsider");

    uint256 public constant WORK_ID = 4021;
    uint256 public constant STUDENTS = 30;
    uint256 public constant ISSUED_AT = 1798761600;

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

    function test_IssueLicence() public {
        vm.prank(publisher);
        vm.expectEmit(true, true, false, true);
        emit LicenceProof.LicenceIssued(1, school, WORK_ID, STUDENTS);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);
        assertEq(licenceProof.licenceCount(), 1);

        vm.prank(publisher);
        vm.expectEmit(true, true, false, true);
        emit LicenceProof.LicenceIssued(2, school, WORK_ID, STUDENTS);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);
        assertEq(licenceProof.licenceCount(), 2);
    }

    function test_RevertIfNonOwnerIssues() public {
        vm.prank(outsider);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, outsider));
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);
        assertEq(licenceProof.licenceCount(), 0);
    }

    function test_RevertIssueZeroValues() public {
        vm.prank(publisher);
        vm.expectRevert(LicenceProof.InvalidWorkId.selector);
        licenceProof.issueLicence(school, 0, STUDENTS);

        vm.prank(publisher);
        vm.expectRevert(LicenceProof.InvalidStudentCount.selector);
        licenceProof.issueLicence(school, WORK_ID, 0);
        assertEq(licenceProof.licenceCount(), 0);
    }

    function test_RevertIssueZeroAddress() public {
        vm.prank(publisher);
        vm.expectRevert(LicenceProof.InvalidHolder.selector);
        licenceProof.issueLicence(address(0), WORK_ID, STUDENTS);
        assertEq(licenceProof.licenceCount(), 0);
    }

    function test_GetLicence() public {
        vm.warp(ISSUED_AT);
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        LicenceProof.Licence memory licence = licenceProof.getLicence(1);
        assertEq(licence.licenceId, 1);
        assertEq(licence.workId, WORK_ID);
        assertEq(licence.holder, school);
        assertEq(licence.students, STUDENTS);
        assertEq(licence.issuedAt, ISSUED_AT);
        assertTrue(licence.status == LicenceProof.Status.Valid);
    }

    function test_GetLicenceNotFound() public view {
        assertTrue(licenceProof.getLicence(0).status == LicenceProof.Status.NotFound);
        assertTrue(licenceProof.getLicence(99).status == LicenceProof.Status.NotFound);
    }

    function test_OutsiderCanReadLicence() public {
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(outsider);
        assertTrue(licenceProof.getLicence(1).status == LicenceProof.Status.Valid);
    }

    function test_RevokeLicence() public {
        vm.warp(ISSUED_AT);
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(publisher);
        vm.expectEmit(true, true, false, true);
        emit LicenceProof.LicenceRevoked(1, school);
        licenceProof.revokeLicence(1);

        LicenceProof.Licence memory licence = licenceProof.getLicence(1);
        assertTrue(licence.status == LicenceProof.Status.Revoked);
        assertEq(licence.licenceId, 1);
        assertEq(licence.workId, WORK_ID);
        assertEq(licence.holder, school);
        assertEq(licence.students, STUDENTS);
        assertEq(licence.issuedAt, ISSUED_AT);
    }

    function test_RevertIfNonOwnerRevokes() public {
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(outsider);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, outsider));
        licenceProof.revokeLicence(1);

        vm.prank(school);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, school));
        licenceProof.revokeLicence(1);

        assertTrue(licenceProof.getLicence(1).status == LicenceProof.Status.Valid);
    }

    function test_RevertRevokeLicenceNotFound() public {
        vm.prank(publisher);
        vm.expectRevert(LicenceProof.LicenceNotFound.selector);
        licenceProof.revokeLicence(1);
    }

    function test_RevertRevokeTwice() public {
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(publisher);
        licenceProof.revokeLicence(1);

        vm.prank(publisher);
        vm.expectRevert(LicenceProof.LicenceAlreadyRevoked.selector);
        licenceProof.revokeLicence(1);
    }

    function test_GetLicencesOfNewHolderIsEmpty() public view {
        assertEq(licenceProof.getLicencesOf(school).length, 0);
    }

    function test_GetLicencesOfListsInOrder() public {
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        uint256[] memory ids = licenceProof.getLicencesOf(school);
        assertEq(ids.length, 2);
        assertEq(ids[0], 1);
        assertEq(ids[1], 2);
    }

    function test_TransferOwnershipMovesAccess() public {
        vm.prank(publisher);
        licenceProof.transferOwnership(school);
        assertEq(licenceProof.owner(), school);

        vm.prank(publisher);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, publisher));
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);
    }

    function test_RenounceOwnershipStopsIssuing() public {
        vm.prank(publisher);
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        vm.prank(publisher);
        licenceProof.renounceOwnership();
        assertEq(licenceProof.owner(), address(0));

        vm.prank(publisher);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, publisher));
        licenceProof.issueLicence(school, WORK_ID, STUDENTS);

        assertTrue(licenceProof.getLicence(1).status == LicenceProof.Status.Valid);
    }

    function test_RejectsDirectEth() public {
        vm.deal(outsider, 1 ether);
        vm.prank(outsider);
        (bool success,) = address(licenceProof).call{value: 1 ether}("");
        assertFalse(success);
        assertEq(address(licenceProof).balance, 0);
    }
}
