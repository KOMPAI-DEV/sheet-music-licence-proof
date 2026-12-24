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

    event LicenceIssued(uint256 indexed licenceId, address indexed holder, uint256 workId, uint256 students);
    event LicenceRevoked(uint256 indexed licenceId, address indexed holder);

    /// @notice Makes the deployer the publisher (owner)
    constructor() Ownable(msg.sender) {}
}
