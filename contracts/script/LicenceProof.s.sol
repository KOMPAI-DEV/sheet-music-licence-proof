// SPDX-License-Identifier: MIT
pragma solidity 0.8.31;

import {Script} from "forge-std/Script.sol";
import {LicenceProof} from "../src/LicenceProof.sol";

/// @title LicenceProofScript
/// @notice Deploys LicenceProof; the broadcasting account becomes the publisher
contract LicenceProofScript is Script {
    function run() public {
        vm.startBroadcast();
        new LicenceProof();
        vm.stopBroadcast();
    }
}
