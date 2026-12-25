// SPDX-License-Identifier: MIT
pragma solidity 0.8.31;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title LicenceProof
/// @author KOMPAI
/// @notice Records licences for digital sheet music
contract LicenceProof is Ownable {
    error InvalidHolder();
    error InvalidWorkId();
    error InvalidStudentCount();
    error LicenceNotFound();
    error LicenceAlreadyRevoked();

    enum Status {
        NotFound,
        Valid,
        Revoked
    }

    struct Licence {
        uint256 licenceId;
        uint256 workId;
        address holder;
        uint256 students;
        uint256 issuedAt;
        Status status;
    }

    mapping(uint256 => Licence) private licences;
    uint256 public licenceCount;
    mapping(address => uint256[]) private licencesByHolder;

    event LicenceIssued(uint256 indexed licenceId, address indexed holder, uint256 workId, uint256 students);
    event LicenceRevoked(uint256 indexed licenceId, address indexed holder);

    /// @notice Makes the deployer the publisher (owner)
    constructor() Ownable(msg.sender) {}

    /// @notice Issues a new licence to a school wallet
    /// @param _holder The school wallet that holds the licence
    /// @param _workId The publisher's catalogue number for the score
    /// @param _students How many students the licence covers
    function issueLicence(address _holder, uint256 _workId, uint256 _students) external onlyOwner {
        if (_holder == address(0)) revert InvalidHolder();
        if (_workId == 0) revert InvalidWorkId();
        if (_students == 0) revert InvalidStudentCount();

        licenceCount += 1;
        licences[licenceCount] = Licence({
            licenceId: licenceCount,
            workId: _workId,
            holder: _holder,
            students: _students,
            issuedAt: block.timestamp,
            status: Status.Valid
        });
        licencesByHolder[_holder].push(licenceCount);

        emit LicenceIssued(licenceCount, _holder, _workId, _students);
    }

    /// @notice Returns a licence; status is NotFound if the number does not exist
    /// @param _licenceId The licence number
    /// @return The licence with all six fields
    function getLicence(uint256 _licenceId) external view returns (Licence memory) {
        return licences[_licenceId];
    }

    /// @notice Revokes a valid licence; the record is kept
    /// @param _licenceId The licence number
    function revokeLicence(uint256 _licenceId) external onlyOwner {
        Licence storage licence = licences[_licenceId];
        if (licence.status == Status.NotFound) revert LicenceNotFound();
        if (licence.status == Status.Revoked) revert LicenceAlreadyRevoked();

        licence.status = Status.Revoked;

        emit LicenceRevoked(_licenceId, licence.holder);
    }

    /// @notice Returns the licence numbers issued to a holder
    /// @param _holder The wallet to look up
    /// @return The list of licence numbers, oldest first
    function getLicencesOf(address _holder) external view returns (uint256[] memory) {
        return licencesByHolder[_holder];
    }
}
