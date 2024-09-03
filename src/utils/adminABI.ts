export const PreMarketAdminAbi = [
  { "type": "constructor", "inputs": [], "stateMutability": "nonpayable" },
  {
    "type": "function",
    "name": "addTokenAddress",
    "inputs": [
      {
        "name": "launchedAddress",
        "type": "address",
        "internalType": "address"
      },
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "changeCut",
    "inputs": [
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" },
      { "name": "newCut", "type": "uint256", "internalType": "uint256" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "changeStatusToCancelled",
    "inputs": [
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "changeStatusToExecuted",
    "inputs": [
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "changeStatusToSettle",
    "inputs": [
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "createIdentifier",
    "inputs": [
      { "name": "tokenName", "type": "string", "internalType": "string" },
      { "name": "tokenImg", "type": "string", "internalType": "string" },
      { "name": "colCut", "type": "uint256", "internalType": "uint256" },
      { "name": "timeDuration", "type": "uint256", "internalType": "uint256" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "getTokenStage",
    "inputs": [
      { "name": "identifier", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint8",
        "internalType": "enum PreMarketAdmin.TokenStage"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "idenToDetails",
    "inputs": [{ "name": "", "type": "bytes32", "internalType": "bytes32" }],
    "outputs": [
      { "name": "tokenName", "type": "string", "internalType": "string" },
      { "name": "tokenImg", "type": "string", "internalType": "string" },
      {
        "name": "tokenAddress",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "stage",
        "type": "uint8",
        "internalType": "enum PreMarketAdmin.TokenStage"
      },
      { "name": "colCut", "type": "uint256", "internalType": "uint256" },
      { "name": "timePeriod", "type": "uint256", "internalType": "uint256" }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "identifierToDetails",
    "inputs": [
      { "name": "iden", "type": "bytes32", "internalType": "bytes32" }
    ],
    "outputs": [
      {
        "name": "",
        "type": "tuple",
        "internalType": "struct PreMarketAdmin.IdentifierDetails",
        "components": [
          { "name": "tokenName", "type": "string", "internalType": "string" },
          { "name": "tokenImg", "type": "string", "internalType": "string" },
          {
            "name": "tokenAddress",
            "type": "address",
            "internalType": "address"
          },
          {
            "name": "stage",
            "type": "uint8",
            "internalType": "enum PreMarketAdmin.TokenStage"
          },
          { "name": "colCut", "type": "uint256", "internalType": "uint256" },
          {
            "name": "timePeriod",
            "type": "uint256",
            "internalType": "uint256"
          }
        ]
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "nameToIdentifier",
    "inputs": [{ "name": "", "type": "string", "internalType": "string" }],
    "outputs": [{ "name": "", "type": "bytes32", "internalType": "bytes32" }],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "owner",
    "inputs": [],
    "outputs": [{ "name": "", "type": "address", "internalType": "address" }],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "renounceOwnership",
    "inputs": [],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "transferOwnership",
    "inputs": [
      { "name": "newOwner", "type": "address", "internalType": "address" }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "event",
    "name": "DetailsUpdated",
    "inputs": [
      {
        "name": "launchedAddress",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "identifier",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "IdentifierCreated",
    "inputs": [
      {
        "name": "tokenName",
        "type": "string",
        "indexed": true,
        "internalType": "string"
      },
      {
        "name": "iden",
        "type": "bytes32",
        "indexed": true,
        "internalType": "bytes32"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "OwnershipTransferred",
    "inputs": [
      {
        "name": "previousOwner",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "newOwner",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "error",
    "name": "OwnableInvalidOwner",
    "inputs": [
      { "name": "owner", "type": "address", "internalType": "address" }
    ]
  },
  {
    "type": "error",
    "name": "OwnableUnauthorizedAccount",
    "inputs": [
      { "name": "account", "type": "address", "internalType": "address" }
    ]
  }
]
