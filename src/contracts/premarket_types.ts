/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/premarket_program.json`.
 */
export type PremarketProgram = {
    "address": "D3mA9E4PsVpnnoZGRFWhaZdqdFmu9ahHKotEhYQXbLiR",
    "metadata": {
      "name": "premarketProgram",
      "version": "0.1.0",
      "spec": "0.1.0",
      "description": "Created with Anchor"
    },
    "instructions": [
      {
        "name": "cancelBuyOrder",
        "discriminator": [
          168,
          199,
          175,
          242,
          230,
          250,
          27,
          100
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "orderAta",
            "writable": true
          },
          {
            "name": "offerAta",
            "writable": true
          },
          {
            "name": "orderEscrow",
            "writable": true
          },
          {
            "name": "offerEscrow",
            "writable": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "buyer",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "orderId",
            "type": "u64"
          }
        ]
      },
      {
        "name": "cancelOffer",
        "discriminator": [
          92,
          203,
          223,
          40,
          92,
          89,
          53,
          119
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "feeAta",
            "writable": true
          },
          {
            "name": "userAta",
            "writable": true
          },
          {
            "name": "escrowTokenAccount",
            "writable": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "offerId",
            "type": "u64"
          }
        ]
      },
      {
        "name": "cancelSellOrder",
        "discriminator": [
          35,
          49,
          106,
          38,
          91,
          127,
          157,
          20
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "orderAta",
            "writable": true
          },
          {
            "name": "offerAta",
            "writable": true
          },
          {
            "name": "orderEscrow",
            "writable": true
          },
          {
            "name": "offerEscrow",
            "writable": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "seller",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "orderId",
            "type": "u64"
          }
        ]
      },
      {
        "name": "claimOrder",
        "discriminator": [
          164,
          202,
          83,
          197,
          77,
          171,
          96,
          234
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "clock"
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "feeAta",
            "writable": true
          },
          {
            "name": "buyerAta",
            "writable": true
          },
          {
            "name": "offerEscrow",
            "writable": true
          },
          {
            "name": "orderEscrow",
            "writable": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "orderId",
            "type": "u64"
          }
        ]
      },
      {
        "name": "createBuyOrder",
        "discriminator": [
          182,
          87,
          0,
          160,
          192,
          66,
          151,
          130
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "userAta",
            "writable": true
          },
          {
            "name": "escrowTokenAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "buyer",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram"
          }
        ],
        "args": [
          {
            "name": "offerId",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "f64"
          }
        ]
      },
      {
        "name": "createConfig",
        "discriminator": [
          201,
          207,
          243,
          114,
          75,
          111,
          47,
          189
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram"
          }
        ],
        "args": [
          {
            "name": "feeSettle",
            "type": "f64"
          },
          {
            "name": "feeCancel",
            "type": "f64"
          },
          {
            "name": "feeWallet",
            "type": "pubkey"
          }
        ]
      },
      {
        "name": "createOffer",
        "discriminator": [
          237,
          233,
          192,
          168,
          248,
          7,
          249,
          241
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "userAta",
            "writable": true
          },
          {
            "name": "escrowTokenAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram"
          }
        ],
        "args": [
          {
            "name": "tokenId",
            "type": "u64"
          },
          {
            "name": "pricePerToken",
            "type": "f64"
          },
          {
            "name": "amount",
            "type": "f64"
          },
          {
            "name": "markPrice",
            "type": "f64"
          },
          {
            "name": "isFullMatch",
            "type": "bool"
          },
          {
            "name": "offerType",
            "type": {
              "defined": {
                "name": "offerType"
              }
            }
          }
        ]
      },
      {
        "name": "createSellOrder",
        "discriminator": [
          53,
          52,
          255,
          44,
          191,
          74,
          171,
          225
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "userAta",
            "writable": true
          },
          {
            "name": "escrowTokenAccount",
            "writable": true,
            "signer": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "seller",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram"
          }
        ],
        "args": [
          {
            "name": "offerId",
            "type": "u64"
          },
          {
            "name": "amount",
            "type": "f64"
          }
        ]
      },
      {
        "name": "createTokenConfig",
        "discriminator": [
          46,
          100,
          190,
          101,
          206,
          230,
          112,
          68
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          },
          {
            "name": "systemProgram"
          }
        ],
        "args": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "logo",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "website",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "twitter",
            "type": {
              "option": "string"
            }
          }
        ]
      },
      {
        "name": "settleOrder",
        "discriminator": [
          80,
          74,
          204,
          34,
          12,
          183,
          66,
          66
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "clock"
          },
          {
            "name": "offer",
            "writable": true
          },
          {
            "name": "order",
            "writable": true
          },
          {
            "name": "exToken"
          },
          {
            "name": "feeAta",
            "writable": true
          },
          {
            "name": "sellerAta",
            "writable": true
          },
          {
            "name": "offerEscrow",
            "writable": true
          },
          {
            "name": "orderEscrow",
            "writable": true
          },
          {
            "name": "tokenMint"
          },
          {
            "name": "buyerTokenAta",
            "writable": true
          },
          {
            "name": "sellerTokenAta",
            "writable": true
          },
          {
            "name": "tokenProgram"
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "orderId",
            "type": "u64"
          }
        ]
      },
      {
        "name": "updateConfig",
        "discriminator": [
          29,
          158,
          252,
          191,
          10,
          83,
          219,
          99
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "feeSettle",
            "type": {
              "option": "f64"
            }
          },
          {
            "name": "feeCancel",
            "type": {
              "option": "f64"
            }
          },
          {
            "name": "feeWallet",
            "type": {
              "option": "pubkey"
            }
          }
        ]
      },
      {
        "name": "updateTokenConfig",
        "discriminator": [
          231,
          122,
          181,
          79,
          255,
          79,
          144,
          167
        ],
        "accounts": [
          {
            "name": "config",
            "writable": true
          },
          {
            "name": "tokenConfig",
            "writable": true
          },
          {
            "name": "authority",
            "writable": true,
            "signer": true
          }
        ],
        "args": [
          {
            "name": "tokenId",
            "type": "u64"
          },
          {
            "name": "settleDuration",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "token",
            "type": {
              "option": "pubkey"
            }
          },
          {
            "name": "status",
            "type": {
              "option": {
                "defined": {
                  "name": "tokenStatus"
                }
              }
            }
          },
          {
            "name": "settleStarts",
            "type": {
              "option": "i64"
            }
          },
          {
            "name": "name",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "logo",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "symbol",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "website",
            "type": {
              "option": "string"
            }
          },
          {
            "name": "twitter",
            "type": {
              "option": "string"
            }
          }
        ]
      }
    ],
    "accounts": [
      {
        "name": "config",
        "discriminator": [
          155,
          12,
          170,
          224,
          30,
          250,
          204,
          130
        ]
      },
      {
        "name": "offer",
        "discriminator": [
          215,
          88,
          60,
          71,
          170,
          162,
          73,
          229
        ]
      },
      {
        "name": "order",
        "discriminator": [
          134,
          173,
          223,
          185,
          77,
          86,
          28,
          51
        ]
      },
      {
        "name": "tokenConfig",
        "discriminator": [
          92,
          73,
          255,
          43,
          107,
          51,
          117,
          101
        ]
      }
    ],
    "events": [
      {
        "name": "offerCancelled",
        "discriminator": [
          45,
          42,
          175,
          214,
          51,
          192,
          154,
          9
        ]
      },
      {
        "name": "offerCreated",
        "discriminator": [
          31,
          236,
          215,
          144,
          75,
          45,
          157,
          87
        ]
      },
      {
        "name": "orderClaimed",
        "discriminator": [
          216,
          186,
          131,
          38,
          14,
          138,
          182,
          248
        ]
      },
      {
        "name": "orderCreated",
        "discriminator": [
          224,
          1,
          229,
          63,
          254,
          60,
          190,
          159
        ]
      },
      {
        "name": "orderSettled",
        "discriminator": [
          32,
          21,
          123,
          33,
          68,
          59,
          136,
          131
        ]
      }
    ],
    "errors": [
      {
        "code": 6000,
        "name": "feeSettleTooHigh",
        "msg": "Settle Fee must be less than 100"
      },
      {
        "code": 6001,
        "name": "feeCancelTooHigh",
        "msg": "Cancel Fee must be less than 100"
      },
      {
        "code": 6002,
        "name": "settleDurationTooShort",
        "msg": "Minimum settle duration must be 1 day"
      },
      {
        "code": 6003,
        "name": "tokenStatusActive",
        "msg": "Token status is active"
      },
      {
        "code": 6004,
        "name": "tokenStatusEnded",
        "msg": "Token status is ended"
      },
      {
        "code": 6005,
        "name": "tokenAddressNotSet",
        "msg": "Token mint address is not set"
      },
      {
        "code": 6006,
        "name": "settleNotEnded",
        "msg": "Settle time has not ended yet"
      },
      {
        "code": 6007,
        "name": "tokenNotActive",
        "msg": "Token status not active"
      },
      {
        "code": 6008,
        "name": "minOfferError",
        "msg": "Offer must be of minimum 10$"
      },
      {
        "code": 6009,
        "name": "offerNotOpen",
        "msg": "Offer status is not open"
      },
      {
        "code": 6010,
        "name": "noOfferAmountLeft",
        "msg": "No offer remaining amount"
      },
      {
        "code": 6011,
        "name": "exTokenMismatch",
        "msg": "ExToken mismatched"
      },
      {
        "code": 6012,
        "name": "offerTypeInvalid",
        "msg": "Offer type invalid"
      },
      {
        "code": 6013,
        "name": "insufficientAllocations",
        "msg": "Amount too high for allocation"
      },
      {
        "code": 6014,
        "name": "invalidAmount",
        "msg": "Order amount is invalid"
      },
      {
        "code": 6015,
        "name": "fullMatchRequired",
        "msg": "Amount must match fully with offer amount"
      },
      {
        "code": 6016,
        "name": "buyerInvalid",
        "msg": "Buyer is invalid"
      },
      {
        "code": 6017,
        "name": "minOrderError",
        "msg": "Order must be of minimum 1$"
      },
      {
        "code": 6018,
        "name": "sellerInvalid",
        "msg": "Seller is invalid"
      },
      {
        "code": 6019,
        "name": "tokenNotSettle",
        "msg": "Token status not settle"
      },
      {
        "code": 6020,
        "name": "settleDurationEnded",
        "msg": "Settle duration has ended"
      },
      {
        "code": 6021,
        "name": "tokenNotEnded",
        "msg": "Token status has not ended yet"
      },
      {
        "code": 6022,
        "name": "orderNotPending",
        "msg": "Order status not pending"
      },
      {
        "code": 6023,
        "name": "tokenNotCancelled",
        "msg": "Token status not cancelled"
      },
      {
        "code": 6024,
        "name": "invalidOrderAuthority",
        "msg": "Order authority is not correct"
      }
    ],
    "types": [
      {
        "name": "config",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "feeWallet",
              "type": "pubkey"
            },
            {
              "name": "feeSettle",
              "type": "f64"
            },
            {
              "name": "feeCancel",
              "type": "f64"
            },
            {
              "name": "lastTokenId",
              "type": "u64"
            },
            {
              "name": "lastOfferId",
              "type": "u64"
            },
            {
              "name": "bump",
              "type": "u8"
            }
          ]
        }
      },
      {
        "name": "offer",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "bump",
              "type": "u8"
            },
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "config",
              "type": "pubkey"
            },
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "tokenId",
              "type": "u64"
            },
            {
              "name": "createdAt",
              "type": "i64"
            },
            {
              "name": "id",
              "type": "u64"
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "pricePerToken",
              "type": "f64"
            },
            {
              "name": "amount",
              "type": "f64"
            },
            {
              "name": "filledAmount",
              "type": "f64"
            },
            {
              "name": "exToken",
              "type": "pubkey"
            },
            {
              "name": "escrowTokenAccount",
              "type": "pubkey"
            },
            {
              "name": "lastOrderId",
              "type": "u64"
            },
            {
              "name": "settleCount",
              "type": "u64"
            },
            {
              "name": "offerType",
              "type": {
                "defined": {
                  "name": "offerType"
                }
              }
            },
            {
              "name": "isFullMatch",
              "type": "bool"
            },
            {
              "name": "status",
              "type": {
                "defined": {
                  "name": "offerStatus"
                }
              }
            }
          ]
        }
      },
      {
        "name": "offerCancelled",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "filledAmount",
              "type": "f64"
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "remainingAmount",
              "type": "f64"
            }
          ]
        }
      },
      {
        "name": "offerCreated",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "offerType",
              "type": {
                "defined": {
                  "name": "offerType"
                }
              }
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "amount",
              "type": "f64"
            },
            {
              "name": "markPrice",
              "type": "f64"
            }
          ]
        }
      },
      {
        "name": "offerStatus",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "open"
            },
            {
              "name": "cancelled"
            },
            {
              "name": "filled"
            }
          ]
        }
      },
      {
        "name": "offerType",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "buy"
            },
            {
              "name": "sell"
            }
          ]
        }
      },
      {
        "name": "order",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "bump",
              "type": "u8"
            },
            {
              "name": "buyer",
              "type": "pubkey"
            },
            {
              "name": "seller",
              "type": "pubkey"
            },
            {
              "name": "config",
              "type": "pubkey"
            },
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "tokenId",
              "type": "u64"
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "offerId",
              "type": "u64"
            },
            {
              "name": "createdAt",
              "type": "i64"
            },
            {
              "name": "id",
              "type": "u64"
            },
            {
              "name": "amount",
              "type": "f64"
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "pricePerToken",
              "type": "f64"
            },
            {
              "name": "exToken",
              "type": "pubkey"
            },
            {
              "name": "escrowTokenAccount",
              "type": "pubkey"
            },
            {
              "name": "orderType",
              "type": {
                "defined": {
                  "name": "orderType"
                }
              }
            },
            {
              "name": "status",
              "type": {
                "defined": {
                  "name": "orderStatus"
                }
              }
            }
          ]
        }
      },
      {
        "name": "orderClaimed",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "buyer",
              "type": "pubkey"
            },
            {
              "name": "seller",
              "type": "pubkey"
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "amount",
              "type": "f64"
            }
          ]
        }
      },
      {
        "name": "orderCreated",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "orderBy",
              "type": "pubkey"
            },
            {
              "name": "offerType",
              "type": {
                "defined": {
                  "name": "offerType"
                }
              }
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "amount",
              "type": "f64"
            }
          ]
        }
      },
      {
        "name": "orderSettled",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "tokenConfig",
              "type": "pubkey"
            },
            {
              "name": "authority",
              "type": "pubkey"
            },
            {
              "name": "offer",
              "type": "pubkey"
            },
            {
              "name": "buyer",
              "type": "pubkey"
            },
            {
              "name": "seller",
              "type": "pubkey"
            },
            {
              "name": "markPrice",
              "type": "f64"
            },
            {
              "name": "amount",
              "type": "f64"
            }
          ]
        }
      },
      {
        "name": "orderStatus",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "pending"
            },
            {
              "name": "settled"
            },
            {
              "name": "claimed"
            },
            {
              "name": "cancelled"
            }
          ]
        }
      },
      {
        "name": "orderType",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "buy"
            },
            {
              "name": "sell"
            }
          ]
        }
      },
      {
        "name": "tokenConfig",
        "type": {
          "kind": "struct",
          "fields": [
            {
              "name": "bump",
              "type": "u8"
            },
            {
              "name": "config",
              "type": "pubkey"
            },
            {
              "name": "id",
              "type": "u64"
            },
            {
              "name": "name",
              "type": "string"
            },
            {
              "name": "symbol",
              "type": "string"
            },
            {
              "name": "logo",
              "type": "string"
            },
            {
              "name": "status",
              "type": {
                "defined": {
                  "name": "tokenStatus"
                }
              }
            },
            {
              "name": "settleDuration",
              "type": "i64"
            },
            {
              "name": "settleStarts",
              "type": {
                "option": "i64"
              }
            },
            {
              "name": "settleTime",
              "type": {
                "option": "i64"
              }
            },
            {
              "name": "token",
              "type": "pubkey"
            },
            {
              "name": "website",
              "type": {
                "option": "string"
              }
            },
            {
              "name": "twitter",
              "type": {
                "option": "string"
              }
            }
          ]
        }
      },
      {
        "name": "tokenStatus",
        "type": {
          "kind": "enum",
          "variants": [
            {
              "name": "active"
            },
            {
              "name": "settle"
            },
            {
              "name": "cancelled"
            }
          ]
        }
      }
    ]
  };
  