/**
 * The GOV.UK Notify template IDs used when sending notifications
 *
 * @module NotifyTemplatesLib
 */

export const NOTIFY_TEMPLATES = Object.freeze({
  alerts: {
    email: {
      reduce: 'd94bf110-b173-4f77-8e9a-cf7b4f95dc00',
      reduceOrStop: '4ebf29e1-f819-4d88-b7e4-ee47df302b9a',
      reduceOrStopWarning: 'bf32327a-f170-4854-8abb-3068aee9cdec',
      reduceWarning: '6ec7265d-8ebb-4217-a62b-9bf0216f8c9f',
      resume: '5eae5e5b-4f9a-4e2e-8d1e-c8d083533fbf',
      stop: 'd7468ba1-ac65-42c4-9785-8998f9c34e01',
      stopWarning: 'a51ace39-3224-4c18-bbb8-c803a6da9a21'
    },
    letter: {
      reduce: 'fafe7d77-7710-46c8-b870-3b5c1e3816d2',
      reduceOrStop: '2d81eaa7-0c34-463b-8ac2-5ff37d5bd800',
      reduceOrStopWarning: '8c77274f-6a61-46a5-82d8-66863320d608',
      reduceWarning: '27499bbd-e854-4f13-884e-30e0894526b6',
      resume: 'ba6b11ad-41fc-4054-87eb-7e9a168ceec2',
      stop: 'c2635893-0dd7-4fff-a152-774707e2175e',
      stopWarning: '7ab10c86-2c23-4376-8c72-9419e7f982bb'
    }
  },
  alternateInvitations: {
    adhoc: {
      letter: {
        'licence holder': '791ba6a9-e821-4df6-b49f-4ab3bb15248f'
      }
    },
    standard: {
      letter: {
        'licence holder': '791ba6a9-e821-4df6-b49f-4ab3bb15248f'
      }
    }
  },
  invitations: {
    adhoc: {
      email: {
        'primary user': '543e5de5-8056-4704-a552-bf4e9084c2ef',
        'returns user': 'fcea4350-5ee0-4a93-a438-a46ff17844c4',
        'single use': '543e5de5-8056-4704-a552-bf4e9084c2ef'
      },
      letter: {
        'licence holder': 'c2c1de42-561f-4f1c-a65f-327f52e91266',
        'returns to': '7af9dd97-863c-40bb-bd79-ff15f1580fc6',
        'single use': 'c2c1de42-561f-4f1c-a65f-327f52e91266'
      }
    },
    standard: {
      email: {
        'primary user': '2fa7fc83-4df1-4f52-bccf-ff0faeb12b6f',
        'returns user': '41c45bd4-8225-4d7e-a175-b48b613b5510',
        'single use': '2fa7fc83-4df1-4f52-bccf-ff0faeb12b6f'
      },
      letter: {
        'licence holder': '4fe80aed-c5dd-44c3-9044-d0289d635019',
        'returns to': '0e535549-99a2-44a9-84a7-589b12d00879',
        'single use': '4fe80aed-c5dd-44c3-9044-d0289d635019'
      }
    }
  },
  reminders: {
    adhoc: {
      email: {
        'primary user': '394f456e-da57-4469-8e83-22284312f8ae',
        'returns user': 'b6f67826-1e22-4a83-a3c4-abb62019432f',
        'single use': '394f456e-da57-4469-8e83-22284312f8ae'
      },
      letter: {
        'licence holder': 'd3f7f7d9-d72b-45b4-b0c3-484128542f5e',
        'returns to': '5d465f69-1c21-4cf0-8bbb-d91c2ba2ec98',
        'single use': 'd3f7f7d9-d72b-45b4-b0c3-484128542f5e'
      }
    },
    standard: {
      email: {
        'primary user': 'f1144bc7-8bdc-4e82-87cb-1a6c69445836',
        'returns user': '038e1807-d1b5-4f09-a5a6-d7eee9030a7a',
        'single use': 'f1144bc7-8bdc-4e82-87cb-1a6c69445836'
      },
      letter: {
        'licence holder': 'c01c808b-094b-4a3a-ab9f-a6e86bad36ba',
        'returns to': 'e9f132c7-a550-4e18-a5c1-78375f07aa2d',
        'single use': 'c01c808b-094b-4a3a-ab9f-a6e86bad36ba'
      }
    }
  },
  renewalFinals: {
    adhoc: {
      email: {
        'single licence': '678f7d4b-f25f-455c-a3ba-f076b75c4fa2'
      },
      letter: {
        'single licence': 'ae0f7ca8-d01b-4fb8-bd73-77a38576054c'
      }
    },
    standard: {
      email: {
        'multiple licences': 'df75cc74-a298-498f-991f-8d2d4106d55b',
        'single licence': '678f7d4b-f25f-455c-a3ba-f076b75c4fa2'
      },
      letter: {
        'multiple licences': '94dbd6fa-4f6a-42fc-9f1d-5a6af57285e3',
        'single licence': 'ae0f7ca8-d01b-4fb8-bd73-77a38576054c'
      }
    }
  },
  renewalInvitations: {
    adhoc: {
      email: {
        'single licence': '53c34f21-4f2e-43f7-97c6-7a7828079665'
      },
      letter: {
        'single licence': 'c7538f40-2c9e-4b09-b539-4869b1cef2db'
      }
    },
    standard: {
      email: {
        'multiple licences': '9ba5065b-6c09-4ca6-8c84-2e68610e3f6e',
        'single licence': '53c34f21-4f2e-43f7-97c6-7a7828079665'
      },
      letter: {
        'multiple licences': '9d1b5d2d-4374-4f62-8393-b8fda12dcc36',
        'single licence': 'c7538f40-2c9e-4b09-b539-4869b1cef2db'
      }
    }
  },
  renewalReminders: {
    adhoc: {
      email: {
        'single licence': '9f74cea1-80b1-480e-8b47-bb82091f0710'
      },
      letter: {
        'single licence': '686c68fd-5f25-4d87-a7d6-ba65ef618fa1'
      }
    },
    standard: {
      email: {
        'multiple licences': 'a3504a61-dd99-4f90-b944-ad9a7d30f94b',
        'single licence': '9f74cea1-80b1-480e-8b47-bb82091f0710'
      },
      letter: {
        'multiple licences': 'c6b2d742-b525-4448-82ee-70ccd2820f84',
        'single licence': '686c68fd-5f25-4d87-a7d6-ba65ef618fa1'
      }
    }
  },
  system: {
    statusAlert: 'c34d1b16-694b-4364-8e7e-83e9dbd34a62'
  },
  users: {
    changeEmailInUseEmail: 'adb02416-e9d3-4e05-a9cc-b24e25675672',
    changeEmailVerificationEmail: '1fd2e8f2-8cb9-4ed1-8fa6-691918c15430',
    existingUserVerificationEmail: 'd9654596-a533-47e9-aa27-2cf869c6aa13',
    newUserVerificationEmail: '3d25b496-abbd-49bb-b943-016019082988',
    passwordLockedEmail: '985907b6-8930-4985-9d27-17369b07e22a',
    passwordResetEmail: 'a699123a-fa28-4938-8d64-5729a36f4437',
    securityCodeLetter: '922099a9-c4df-4bb7-897a-6326974ebb07',
    verificationEmail: '45b79d3a-39f2-44cf-b8f9-012c952dbd92'
  }
})
