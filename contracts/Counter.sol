// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Counter
/// @notice A minimal counter on the QoreChain Diana testnet (chain 9800).
/// @dev Written fresh from the deployed contract's verified on-chain
///      interface — `count()` 0x06661abd, `increment()` 0xd09de08a,
///      `set(uint256)` 0x60fe47b1, `CountChanged(uint256)` event — and its
///      371-byte runtime code (eth_getCode, 0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37).
///      Nothing was copied from any template: this is the canonical minimal
///      Counter that exposes exactly that interface. Whether this source
///      reproduces the deployed bytecode byte-for-byte depends on the
///      compiler version and optimizer settings used at deploy time; see
///      contracts/README.md for the comparison result.
contract Counter {
    uint256 public count;

    event CountChanged(uint256 count);

    /// @notice Increment the counter by one and emit the new value.
    function increment() public {
        count += 1;
        emit CountChanged(count);
    }

    /// @notice Set the counter to an explicit value and emit it.
    function set(uint256 value) public {
        count = value;
        emit CountChanged(count);
    }
}
