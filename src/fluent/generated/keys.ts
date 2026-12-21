import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'acl-ai_log-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: 'fc9e110aa77f4a089373f97b0dedb02f'
                    }
                    'acl-ai_log-read-all-admin': {
                        table: 'sys_security_acl'
                        id: '1c018448f79d41b68e7550605d99f7bf'
                    }
                    'acl-ai_log-read-row-admin': {
                        table: 'sys_security_acl'
                        id: '7347e0750d1e48afb51ed232bd7892eb'
                    }
                    'acl-assessment-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '17d96932a7404fe2a9596a136892ceb4'
                    }
                    'acl-assessment-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: 'c75cf76346f140af8208fe7307c3a043'
                    }
                    'acl-assessment-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: '00d0d4cdf3454747b591d352e9f82a2f'
                    }
                    'acl-assessment-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: 'cbba72d582a846469f62e9015b2d187f'
                    }
                    'acl-assessment-write-all-admin': {
                        table: 'sys_security_acl'
                        id: '0e86f0b98024403cbe75bb2f146741d6'
                    }
                    'acl-assessment-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '10103b60366840a68b0e0da6f583b88f'
                    }
                    'acl-business_outcome-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '457c93877e14474ebd34de5374d045ed'
                    }
                    'acl-business_outcome-create-row-business_owner': {
                        table: 'sys_security_acl'
                        id: 'ce91d3d26e2245de8e12d62f2c7e8af1'
                    }
                    'acl-business_outcome-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: 'ac55b66b4aad44d0a05bf74cbbf147f8'
                    }
                    'acl-business_outcome-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: 'c1912bb4471144bebccd7a1ac734c071'
                    }
                    'acl-business_outcome-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: '5e290efe18834bab892703b2903c6463'
                    }
                    'acl-business_outcome-write-all-admin': {
                        table: 'sys_security_acl'
                        id: '05688a7c39e940cca3f201d0cd030918'
                    }
                    'acl-business_outcome-write-all-business_owner': {
                        table: 'sys_security_acl'
                        id: '4fa195125cbf400d9cb9ee86ec24de6b'
                    }
                    'acl-business_outcome-write-baseline_change_reason-admin': {
                        table: 'sys_security_acl'
                        id: 'ed7d876b35f74cbba813c3d522fe7ec0'
                    }
                    'acl-business_outcome-write-baseline_date-admin': {
                        table: 'sys_security_acl'
                        id: '46cf1543a9404341bb6db7b22095d6e3'
                    }
                    'acl-business_outcome-write-baseline-admin': {
                        table: 'sys_security_acl'
                        id: '5d9616d438e446baa65ddefeac4aef8a'
                    }
                    'acl-business_outcome-write-baseline-owner-first': {
                        table: 'sys_security_acl'
                        id: 'b82216fbdaef49ddaa92376a7fd661ad'
                    }
                    'acl-business_outcome-write-current_value_date-admin': {
                        table: 'sys_security_acl'
                        id: '87ee8bb9e1a64b808ceaebbe015bf72f'
                    }
                    'acl-business_outcome-write-current_value-admin': {
                        table: 'sys_security_acl'
                        id: '3a796b2fe8cd4ce994250191a3f00c2c'
                    }
                    'acl-business_outcome-write-manual_value_by-admin': {
                        table: 'sys_security_acl'
                        id: 'cea297bf6d794f37806ea9da0ca056f6'
                    }
                    'acl-business_outcome-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '629bb89e79314948adb13a306010213a'
                    }
                    'acl-business_outcome-write-row-business_owner': {
                        table: 'sys_security_acl'
                        id: '2a7d78a4d4c3480a888cc6e3879506b0'
                    }
                    'acl-business_outcome-write-status-admin': {
                        table: 'sys_security_acl'
                        id: '31e3edfc017340498ab909597becd3fc'
                    }
                    'acl-capability-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '2b15e729f2f44e45a6d3f004d61f19a3'
                    }
                    'acl-capability-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: '9e6c995a6092430b8fcd0522e78723e0'
                    }
                    'acl-capability-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: 'b67ed4f353f2441f9cebef81021cc8c2'
                    }
                    'acl-capability-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: '9459356932284b5eaaffee7a118a05db'
                    }
                    'acl-capability-write-all-admin': {
                        table: 'sys_security_acl'
                        id: 'b3ac89fbee13428cbc6f5a7994649bc7'
                    }
                    'acl-capability-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '2eda6f44eb774a979ea80b253d1e95a4'
                    }
                    'acl-opportunity-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '985e2ff30af54c3a9bd12a852227b584'
                    }
                    'acl-opportunity-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: 'af23eaf9824c4f5e94270aece40489eb'
                    }
                    'acl-opportunity-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: '1e5d41bb7ce241cfa2ab1117d11a2e1b'
                    }
                    'acl-opportunity-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: 'de0011943c6f4ed1b844bd993ec57f18'
                    }
                    'acl-opportunity-write-activity_log-analyst': {
                        table: 'sys_security_acl'
                        id: 'b8d79ea1547b4f729cd8146df6e010d8'
                    }
                    'acl-opportunity-write-all-admin': {
                        table: 'sys_security_acl'
                        id: '80e181c6cae340728bab7951a2fa1835'
                    }
                    'acl-opportunity-write-assigned_to-analyst': {
                        table: 'sys_security_acl'
                        id: '73da4f7aff874f27af2a37d5d9c78355'
                    }
                    'acl-opportunity-write-assignment_group-analyst': {
                        table: 'sys_security_acl'
                        id: '7922f0234f034a93bf561b5d0aa99780'
                    }
                    'acl-opportunity-write-business_impact-analyst': {
                        table: 'sys_security_acl'
                        id: 'cffd163ef0ec46b8b88fb9deff50cf57'
                    }
                    'acl-opportunity-write-effort-analyst': {
                        table: 'sys_security_acl'
                        id: '47abc4826488489ab0721945c68e50d5'
                    }
                    'acl-opportunity-write-priority_reason-analyst': {
                        table: 'sys_security_acl'
                        id: '29348502442d427fb13385cf1586df73'
                    }
                    'acl-opportunity-write-priority-analyst': {
                        table: 'sys_security_acl'
                        id: '87c39790dbd64befbf004905042c2d56'
                    }
                    'acl-opportunity-write-rejection_reason-analyst': {
                        table: 'sys_security_acl'
                        id: '5b07cebe9d1e437496ed6af6865d2af3'
                    }
                    'acl-opportunity-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '40ac70a690de4c9b81392cd34dc49219'
                    }
                    'acl-opportunity-write-row-analyst': {
                        table: 'sys_security_acl'
                        id: 'cef961ac9d944f02a24d9a9d1dd507a7'
                    }
                    'acl-opportunity-write-state-analyst': {
                        table: 'sys_security_acl'
                        id: '1a5b0fc90671489fac5352751156e921'
                    }
                    'acl-opportunity-write-value-analyst': {
                        table: 'sys_security_acl'
                        id: '7c5687f89e074649aceb09bd60b8dbdc'
                    }
                    'acl-opportunity-write-work_notes-analyst': {
                        table: 'sys_security_acl'
                        id: '2b7a3f455ae1404895dd4c316a0be418'
                    }
                    'acl-outcome_result-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '79bb2eea4792453cbea0426ca176ce4d'
                    }
                    'acl-outcome_result-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: '1ce896f1970842de9147724f87859dce'
                    }
                    'acl-outcome_result-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: '0a2080f1c987495faafd3b87a37bf6fd'
                    }
                    'acl-outcome_result-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: 'fe45d00e54cc4a36b43ac4874a9f5f8a'
                    }
                    'acl-outcome_result-write-all-admin': {
                        table: 'sys_security_acl'
                        id: '024c76b01b4e4f1f80639e8a3741aaa1'
                    }
                    'acl-outcome_result-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '5d4bc96700534e01be0bb29fd9c620af'
                    }
                    'acl-rest-workspace': {
                        table: 'sys_security_acl'
                        id: 'f7e586e453f24710bb2c6efcec936c86'
                    }
                    'acl-result-create-row-admin': {
                        table: 'sys_security_acl'
                        id: 'ebde995a006b48e8a40f0fb480e418bc'
                    }
                    'acl-result-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: 'bc956af67d2949e0a70e56cbacf79e9a'
                    }
                    'acl-result-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: 'd3e28829ee06403ea4e71b844c74cdde'
                    }
                    'acl-result-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: '17d7ca6f34684a07ad119c448f575f87'
                    }
                    'acl-result-write-all-admin': {
                        table: 'sys_security_acl'
                        id: 'e65984205aff4cb295e3d587223d21d8'
                    }
                    'acl-result-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '4b39eaf4b35f43288f635cc783040e2f'
                    }
                    'acl-roadmap_item-create-row-admin': {
                        table: 'sys_security_acl'
                        id: '60a69210d9f448f0823f50c4596b1193'
                    }
                    'acl-roadmap_item-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: '93d5df8b80a74fd98b90bc0769a6b47b'
                    }
                    'acl-roadmap_item-read-all-viewer': {
                        table: 'sys_security_acl'
                        id: 'e5b3708402674be298b836ac8f0dbdfb'
                    }
                    'acl-roadmap_item-read-row-viewer': {
                        table: 'sys_security_acl'
                        id: '3ad6932c6ad2476f9070bdfa1282b78b'
                    }
                    'acl-roadmap_item-write-all-admin': {
                        table: 'sys_security_acl'
                        id: '3ac3423752ee45998ebe9dac2a45d3d8'
                    }
                    'acl-roadmap_item-write-row-admin': {
                        table: 'sys_security_acl'
                        id: '67c591f2d3ef4ad3aeb72d470a885cb4'
                    }
                    'acl-roadmap_item-write-row-analyst': {
                        table: 'sys_security_acl'
                        id: '769f6ca86abc46c495700c86cffcaafc'
                    }
                    'acl-roadmap_item-write-sequence-analyst': {
                        table: 'sys_security_acl'
                        id: 'f590dd1b5b2c4bc5992a70300a401246'
                    }
                    'acl-security_defect-create-row-admin': {
                        table: 'sys_security_acl'
                        id: 'd0c8277f279f41839553f201d1e8a5b3'
                    }
                    'acl-security_defect-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: '25c26bbcf81149f79232c2a0ee8588ac'
                    }
                    'acl-security_defect-read-all-tester': {
                        table: 'sys_security_acl'
                        id: 'c798928931aa43ee800c3055c0e2166e'
                    }
                    'acl-security_defect-read-row-tester': {
                        table: 'sys_security_acl'
                        id: '245ce6b5eea24b2396833395f580f42d'
                    }
                    'acl-security_defect-write-all-admin': {
                        table: 'sys_security_acl'
                        id: 'c40a3a58197542e180bb50e8f0a13b7e'
                    }
                    'acl-security_defect-write-row-admin': {
                        table: 'sys_security_acl'
                        id: 'edb841d9a02e49e5aa069e3d32855341'
                    }
                    'acl-security_test_log-create-row-tester': {
                        table: 'sys_security_acl'
                        id: 'dd4a9327ec01446da972ab13ea9d8c66'
                    }
                    'acl-security_test_log-delete-row-admin': {
                        table: 'sys_security_acl'
                        id: '3c366cf524bf484d9cf1d5d271bb8d26'
                    }
                    'acl-security_test_log-read-all-tester': {
                        table: 'sys_security_acl'
                        id: '92327c6d608b4fcfb629f649b044126c'
                    }
                    'acl-security_test_log-read-row-tester': {
                        table: 'sys_security_acl'
                        id: '6dfba8a3bf13417097a92d3972006121'
                    }
                    'acl-security_test_log-write-all-tester': {
                        table: 'sys_security_acl'
                        id: 'bae4a3ecaff44752941f3a075442abbb'
                    }
                    'acl-security_test_log-write-row-tester': {
                        table: 'sys_security_acl'
                        id: '2cf0f079716345a79b2a1a29748b1618'
                    }
                    'acl-support-create-viewer': {
                        table: 'sys_security_acl'
                        id: '6d6b8bd7ca5d49a59ed6e64dbdd3a15f'
                    }
                    'acl-support-delete-admin': {
                        table: 'sys_security_acl'
                        id: 'f6ee957f10e7495b9e6cdd6ed635a351'
                    }
                    'acl-support-read-admin': {
                        table: 'sys_security_acl'
                        id: '04714fcd411544429bda61c4d3a133c4'
                    }
                    'acl-support-read-fields-viewer': {
                        table: 'sys_security_acl'
                        id: 'bdb2fa1ac78341f1b8931d25bfbc1dc0'
                    }
                    'acl-support-read-own-viewer': {
                        table: 'sys_security_acl'
                        id: 'd18acbdc975f47da884e1d8fb19adf84'
                    }
                    'acl-support-write-admin': {
                        table: 'sys_security_acl'
                        id: 'b7c13e91afde43b2990f2c55670f50bc'
                    }
                    'acl-support-write-fields-admin': {
                        table: 'sys_security_acl'
                        id: 'c2fea43588564e12838e21769669ecdb'
                    }
                    'acl-weekly-assessment-read-admin': {
                        table: 'sys_security_acl'
                        id: '4b1e07fac7dc44d491271e8970c3211f'
                    }
                    'acl-weekly-assessment-read-deny-nonadmin': {
                        table: 'sys_security_acl'
                        id: 'c4423685a0794f63ac96953dd87bbab2'
                    }
                    'acl-weekly-assessment-read-fields-admin': {
                        table: 'sys_security_acl'
                        id: 'd097a7094b4e4e0285477d48b14b084e'
                    }
                    'acl-weekly-assessment-write-admin': {
                        table: 'sys_security_acl'
                        id: 'c37f4210706e4a6a9a04f44a37dbabed'
                    }
                    'acl-weekly-assessment-write-day-admin': {
                        table: 'sys_security_acl'
                        id: '75cb3cad33bb4d10a06009a66ede88c7'
                    }
                    'acl-weekly-assessment-write-deny-nonadmin': {
                        table: 'sys_security_acl'
                        id: 'c003b3135c78455fb0ac48a9d072132e'
                    }
                    'acl-weekly-assessment-write-time-admin': {
                        table: 'sys_security_acl'
                        id: '3506396e653d46edb2441d4bedaa7859'
                    }
                    'assessment-related-list-outcome-results': {
                        table: 'sys_ui_related_list_entry'
                        id: 'f5aef0cb02854d2d9d7729ba556c99ed'
                    }
                    'assessment-related-list-results': {
                        table: 'sys_ui_related_list_entry'
                        id: '36cb39bf949a462abec8dd61e3590fb0'
                    }
                    'assessment-related-lists': {
                        table: 'sys_ui_related_list'
                        id: '7317b793ed73456e8276478a6a11223d'
                    }
                    'atf-api-admin': {
                        table: 'sys_atf_test'
                        id: 'b1f147065ca2445ba7bb436eb6cff0ee'
                    }
                    'atf-api-admin-step': {
                        table: 'sys_atf_step'
                        id: '37890fb9faad49499ae85bcf50705b4b'
                    }
                    'atf-api-admin-user': {
                        table: 'sys_atf_step'
                        id: '44375c9fa89743699722b2bb46db32bf'
                    }
                    'atf-api-analyst': {
                        table: 'sys_atf_test'
                        id: 'c3128b01e06440989e55d0a435585794'
                    }
                    'atf-api-analyst-step': {
                        table: 'sys_atf_step'
                        id: '340d4a9758f84c8ba5024d02333da41b'
                    }
                    'atf-api-analyst-user': {
                        table: 'sys_atf_step'
                        id: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                    }
                    'atf-api-business_owner': {
                        table: 'sys_atf_test'
                        id: '4b1fe4dc093e4a3098b433737f8529b9'
                    }
                    'atf-api-business_owner-step': {
                        table: 'sys_atf_step'
                        id: 'f5a290a2f758462987403c19d3b9d3e2'
                    }
                    'atf-api-business_owner-user': {
                        table: 'sys_atf_step'
                        id: 'c9ae430f2bb34114a73a303bef2d2ace'
                    }
                    'atf-api-norole': {
                        table: 'sys_atf_test'
                        id: '950e9ed4282f4bd58cc1bf2c13a8e694'
                    }
                    'atf-api-norole-step': {
                        table: 'sys_atf_step'
                        id: 'e10bde5997734b21beaf0f671faa2c4c'
                    }
                    'atf-api-norole-user': {
                        table: 'sys_atf_step'
                        id: 'c2bd2a8186c544999ad928fa28c51258'
                    }
                    'atf-api-viewer': {
                        table: 'sys_atf_test'
                        id: 'ccd3ddf6504048719312570bf05d623b'
                    }
                    'atf-api-viewer-step': {
                        table: 'sys_atf_step'
                        id: 'e272648d95de435895468bb4c628c0af'
                    }
                    'atf-api-viewer-user': {
                        table: 'sys_atf_step'
                        id: 'a7061fddacca4c768bbf4efbed882acc'
                    }
                    'atf-assessment-run': {
                        table: 'sys_atf_test'
                        id: '00baa202b31546329a931136feb0f392'
                    }
                    'atf-assessment-run-step': {
                        table: 'sys_atf_step'
                        id: '70f532acab9e4593b78a4f29619d5326'
                    }
                    'atf-baseline-lock': {
                        table: 'sys_atf_test'
                        id: 'cc6dbae28789404e879e8907c0b41833'
                    }
                    'atf-baseline-lock-setup': {
                        table: 'sys_atf_step'
                        id: 'b1369cb979dc46b38cd9beca4b6f2899'
                    }
                    'atf-baseline-lock-try': {
                        table: 'sys_atf_step'
                        id: 'c5a209b603754636b967bf54573ddc56'
                    }
                    'atf-baseline-lock-user': {
                        table: 'sys_atf_step'
                        id: 'c78765c4e89f44dea6a1e3adb5917c48'
                    }
                    'atf-capability-mapping-admin-setup': {
                        table: 'sys_atf_step'
                        id: '887f4034fa864bf1aa6e0b72aa22750c'
                    }
                    'atf-capability-mapping-admin-ui': {
                        table: 'sys_atf_test'
                        id: '07b56f6eb7e242e4b14148c16cb13aa6'
                    }
                    'atf-capability-mapping-admin-ui-step': {
                        table: 'sys_atf_step'
                        id: '958a6a02b8504db681a2a6fb5c0cfe26'
                    }
                    'atf-capability-mapping-admin-user': {
                        table: 'sys_atf_step'
                        id: '3535e491a402448c98395696f98baf67'
                    }
                    'atf-capability-mapping-admin-verify': {
                        table: 'sys_atf_step'
                        id: 'ff6aa015c72d42f7bc159387649c6778'
                    }
                    'atf-capability-mapping-viewer-cleanup': {
                        table: 'sys_atf_step'
                        id: '04ab25f389cc4a48b21dfaef683027e1'
                    }
                    'atf-capability-mapping-viewer-setup': {
                        table: 'sys_atf_step'
                        id: '3d759b3b491a432396a1f4ec88b2d10b'
                    }
                    'atf-capability-mapping-viewer-ui': {
                        table: 'sys_atf_test'
                        id: 'ddac388bc6154f15ae47eadbe3e92caf'
                    }
                    'atf-capability-mapping-viewer-ui-step': {
                        table: 'sys_atf_step'
                        id: '15bf8164e20245159d68d466e182b4e6'
                    }
                    'atf-capability-mapping-viewer-user': {
                        table: 'sys_atf_step'
                        id: '16b20825250f4cb2bfb999636602fa54'
                    }
                    'atf-engine-success-failure': {
                        table: 'sys_atf_test'
                        id: 'b33d29903c4f4d71aa292c6826453237'
                    }
                    'atf-engine-success-failure-step': {
                        table: 'sys_atf_step'
                        id: '16276da57dc0435f81c088ed3853d81d'
                    }
                    'atf-gap-rules': {
                        table: 'sys_atf_test'
                        id: 'b03e5f78bcfe4ee0b031337716a6d6f6'
                    }
                    'atf-gap-rules-step': {
                        table: 'sys_atf_step'
                        id: '349c4350ca5240ceb541d6be815a9fb8'
                    }
                    'atf-inactive-app-plugin-discovery': {
                        table: 'sys_atf_test'
                        id: '8fdc18a6cc4e46b6a6dd618c9f45816c'
                    }
                    'atf-inactive-app-plugin-discovery-check': {
                        table: 'sys_atf_step'
                        id: 'f488618634e8404baaadfc7f62f4bafd'
                    }
                    'atf-opportunity-analyst': {
                        table: 'sys_atf_test'
                        id: 'f53e2aefaed0449d9b1377329e66f343'
                    }
                    'atf-opportunity-analyst-check': {
                        table: 'sys_atf_step'
                        id: 'ab1a1a28a9d9411487fd9c4c25990415'
                    }
                    'atf-opportunity-analyst-setup': {
                        table: 'sys_atf_step'
                        id: '77c02654e664449ca166b31306f38509'
                    }
                    'atf-opportunity-analyst-user': {
                        table: 'sys_atf_step'
                        id: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                    }
                    'atf-opportunity-viewer': {
                        table: 'sys_atf_test'
                        id: '82a323586e1141edbb32c03a31e30dc0'
                    }
                    'atf-opportunity-viewer-check': {
                        table: 'sys_atf_step'
                        id: '022cc2f260314ef8afb860882b2b4272'
                    }
                    'atf-opportunity-viewer-setup': {
                        table: 'sys_atf_step'
                        id: 'f4f3b4f73c124048b3df1719a7d9ee24'
                    }
                    'atf-opportunity-viewer-user': {
                        table: 'sys_atf_step'
                        id: 'b06139e2767c4e39b362b4158e1c6c87'
                    }
                    'atf-outcome-improvement-status': {
                        table: 'sys_atf_test'
                        id: 'ce368193e2354301aafe6e13f99e1ff6'
                    }
                    'atf-outcome-improvement-status-step': {
                        table: 'sys_atf_step'
                        id: '54e1966a237a472486226b7c2c0d6939'
                    }
                    'atf-priority-rules': {
                        table: 'sys_atf_test'
                        id: '7b26bfc6a97346ecba7654e759021868'
                    }
                    'atf-priority-rules-step': {
                        table: 'sys_atf_step'
                        id: 'cee2616fda6f49c4ba8e4489e83ed3fb'
                    }
                    'atf-roadmap-boundaries': {
                        table: 'sys_atf_test'
                        id: '2391b84c5958446c9c858a796bd0fc86'
                    }
                    'atf-roadmap-boundaries-step': {
                        table: 'sys_atf_step'
                        id: '3d49e196933d4062a4d55b84afb5d507'
                    }
                    'atf-run-now-admin': {
                        table: 'sys_atf_test'
                        id: '23837fc3f0634463b826537754c89f9e'
                    }
                    'atf-run-now-admin-step': {
                        table: 'sys_atf_step'
                        id: '3a51949faba74959a4cd6cbc24a6f3c5'
                    }
                    'atf-run-now-admin-user': {
                        table: 'sys_atf_step'
                        id: '7448af8df3e14c26b0160735b9c69d58'
                    }
                    'atf-run-now-analyst': {
                        table: 'sys_atf_test'
                        id: '6f074feb2e1740d996222ec6e4695e18'
                    }
                    'atf-run-now-analyst-step': {
                        table: 'sys_atf_step'
                        id: '0e3af6da442d45bca9c4717a6d2eb599'
                    }
                    'atf-run-now-analyst-user': {
                        table: 'sys_atf_step'
                        id: 'aee5b46cc6a44a28969d3460a0ef690a'
                    }
                    'atf-s7-full-run': {
                        table: 'sys_atf_test'
                        id: 'bb62288e75374e1dafcde26ca4c31deb'
                    }
                    'atf-s7-full-run-step': {
                        table: 'sys_atf_step'
                        id: '906fb6733a144ad5a1bb8b0891f3f8ea'
                    }
                    'atf-s7-gap-records': {
                        table: 'sys_atf_test'
                        id: 'b699314755b547d2ab937c9b2d9bee3b'
                    }
                    'atf-s7-gap-records-step': {
                        table: 'sys_atf_step'
                        id: 'b293259779e14f969b2b6d2bcd698da6'
                    }
                    'atf-s7-gap-rules': {
                        table: 'sys_atf_test'
                        id: '09be684ea51f470aa04c589f6abf7abd'
                    }
                    'atf-s7-gap-rules-step': {
                        table: 'sys_atf_step'
                        id: 'cb1bb29a5892440ab823adffae102b13'
                    }
                    'atf-s7-outcome-rules': {
                        table: 'sys_atf_test'
                        id: 'e1f7fb3d61e34730b8747e62dc7a0445'
                    }
                    'atf-s7-outcome-rules-step': {
                        table: 'sys_atf_step'
                        id: 'c70babc4779d4c18aac949d7f8629956'
                    }
                    'atf-s7-outcome-run': {
                        table: 'sys_atf_test'
                        id: '94561c86085f47f0bb463d03d08ab9a2'
                    }
                    'atf-s7-outcome-run-step': {
                        table: 'sys_atf_step'
                        id: 'e7102c7ef21f48bd99edb84320c43874'
                    }
                    'atf-s7-scoring-rules': {
                        table: 'sys_atf_test'
                        id: 'e7f92d517f12454e9d90616696d60d80'
                    }
                    'atf-s7-scoring-rules-step': {
                        table: 'sys_atf_step'
                        id: 'f06c3bc565ec4e6e82b2c4cba4de290b'
                    }
                    'atf-s7-scoring-run': {
                        table: 'sys_atf_test'
                        id: 'ef11c323054442218738dcc0166ee07f'
                    }
                    'atf-s7-scoring-run-step': {
                        table: 'sys_atf_step'
                        id: 'd8f7dc4ca9ea4eb5b07ba4465fd6af13'
                    }
                    'atf-s7-sec-admin': {
                        table: 'sys_atf_test'
                        id: '5113a8f57b7c40d49571bf88336588de'
                    }
                    'atf-s7-sec-admin-step': {
                        table: 'sys_atf_step'
                        id: '6261c987437e4659b65596324b06c9bd'
                    }
                    'atf-s7-sec-admin-user': {
                        table: 'sys_atf_step'
                        id: 'd5f921aa1e1444fc9baf89646f350776'
                    }
                    'atf-s7-sec-analyst': {
                        table: 'sys_atf_test'
                        id: '9bf9af4da07d4276bf73347e14c3b5ef'
                    }
                    'atf-s7-sec-analyst-step': {
                        table: 'sys_atf_step'
                        id: 'c61ef18f8f5441e386741b8f72672010'
                    }
                    'atf-s7-sec-analyst-user': {
                        table: 'sys_atf_step'
                        id: '19739532cb9e41348ef0f2a01f0bd841'
                    }
                    'atf-s7-sec-norole': {
                        table: 'sys_atf_test'
                        id: '3dc74d186d334b8c8c679345a0876793'
                    }
                    'atf-s7-sec-norole-step': {
                        table: 'sys_atf_step'
                        id: 'e3a5e7fdb7a649fb9d213b3226717499'
                    }
                    'atf-s7-sec-norole-user': {
                        table: 'sys_atf_step'
                        id: '221f3b21efd3497ead66e94dee77543e'
                    }
                    'atf-s7-sec-owner': {
                        table: 'sys_atf_test'
                        id: '47a958c4ba6b4f50a21b7bf595dd0308'
                    }
                    'atf-s7-sec-owner-step': {
                        table: 'sys_atf_step'
                        id: 'd7566c0d0e9b4fa5b386d7ae2ee7528f'
                    }
                    'atf-s7-sec-owner-user': {
                        table: 'sys_atf_step'
                        id: '2bb62b730dd3434ca6ed6dc31dfa7203'
                    }
                    'atf-s7-sec-viewer': {
                        table: 'sys_atf_test'
                        id: '9cefba9b2f7b4f049566f09003741369'
                    }
                    'atf-s7-sec-viewer-step': {
                        table: 'sys_atf_step'
                        id: 'f97c24c456e24fd0b505621319bbe476'
                    }
                    'atf-s7-sec-viewer-user': {
                        table: 'sys_atf_step'
                        id: '717f2131eb544ff084127f8129c83f09'
                    }
                    'atf-scoring-rules': {
                        table: 'sys_atf_test'
                        id: '58caa09b0a7947e7afea99a5c128a567'
                    }
                    'atf-scoring-rules-step': {
                        table: 'sys_atf_step'
                        id: '7514885695154efe9994185045e461f1'
                    }
                    'atf-security-test-log': {
                        table: 'sys_atf_test'
                        id: 'df68df098f4e42abacd4e8e9549de3d7'
                    }
                    'atf-security-test-log-check': {
                        table: 'sys_atf_step'
                        id: '4801386de9394dc18bffa9bc33e90dce'
                    }
                    'atf-stry0015242-assessment-result-layout': {
                        table: 'sys_atf_test'
                        id: '6242bc2b8aa94d9c9f4af35660b2d070'
                        deleted: false
                    }
                    'atf-stry0015242-assessment-result-layout-check': {
                        table: 'sys_atf_step'
                        id: 'ad9c6e81cf2f43f7a0a98157bd56d798'
                        deleted: false
                    }
                    'atf-stry0015244-opportunity-choices': {
                        table: 'sys_atf_test'
                        id: '2c00bb3446e545a19a8178050a889ec5'
                    }
                    'atf-stry0015244-opportunity-choices-check': {
                        table: 'sys_atf_step'
                        id: '6a12d36bde834973ae27c79d4766226b'
                    }
                    'atf-stry0015288-read-all-licenses': {
                        table: 'sys_atf_test'
                        id: 'fcd9daec8d5e475aabc7970e61396cff'
                    }
                    'atf-stry0015288-read-all-licenses-check': {
                        table: 'sys_atf_step'
                        id: '24a37a37011a44168ffe4cdeea7aaf16'
                    }
                    'atf-stry0015290-license-discovery': {
                        table: 'sys_atf_test'
                        id: '9c1be34b2f074d2ba94f238799a9934f'
                    }
                    'atf-stry0015290-license-discovery-check': {
                        table: 'sys_atf_step'
                        id: 'ab9d12dab57b4b40b3d0f1a74aac6a95'
                    }
                    'atf-stry0015291-subscription-count-mapping': {
                        table: 'sys_atf_test'
                        id: 'cdeb79b6209f45879255436477ede6dd'
                    }
                    'atf-stry0015291-subscription-count-mapping-check': {
                        table: 'sys_atf_step'
                        id: 'a3d714cc26e8497bba59a4f4fe91dab5'
                    }
                    'atf-stry0015296-discover-all-apps': {
                        table: 'sys_atf_test'
                        id: 'c0dc6866eaa740799852c447ea511255'
                    }
                    'atf-stry0015296-discover-all-apps-check': {
                        table: 'sys_atf_step'
                        id: '1e9e7d8b93f1487289a066aa9ab42aa3'
                    }
                    'atf-stry0015301-exclude-pivot-app': {
                        table: 'sys_atf_test'
                        id: '7380c401b520468e87fe8db6c49a4f69'
                    }
                    'atf-stry0015301-exclude-pivot-app-check': {
                        table: 'sys_atf_step'
                        id: '73fdbbb8de284169a24b3a034bbde468'
                    }
                    'atf-stry0015302-discovery-count-logs': {
                        table: 'sys_atf_test'
                        id: 'f8526efdc42149cdbba250a465f8121a'
                    }
                    'atf-stry0015302-discovery-count-logs-check': {
                        table: 'sys_atf_step'
                        id: '686ee3f1c0b644638f56ffa0a0d80e76'
                    }
                    'atf-stry0015305-discovery-owned-fields': {
                        table: 'sys_atf_test'
                        id: '696244bdd1544b67a41d5d4a6759b8c9'
                    }
                    'atf-stry0015305-discovery-owned-fields-check': {
                        table: 'sys_atf_step'
                        id: '291660c956b546f29a03d3a99dea203f'
                    }
                    'atf-stry0015306-discovery-timestamps': {
                        table: 'sys_atf_test'
                        id: '6c07def93aa8483090384a067156a7d4'
                    }
                    'atf-stry0015306-discovery-timestamps-check': {
                        table: 'sys_atf_step'
                        id: '40ff73487fe641b6b3766f095f19c5cc'
                    }
                    'atf-stry0015309-repeat-discovery': {
                        table: 'sys_atf_test'
                        id: 'd5faa2e2a96a464aa242c37fe69c72fb'
                    }
                    'atf-stry0015309-repeat-discovery-check': {
                        table: 'sys_atf_step'
                        id: '00fea9c324fa4a3a971941a9cfe80fb0'
                    }
                    'atf-stry0015312-capability-linked-app': {
                        table: 'sys_atf_test'
                        id: '28b65913a13447e0ad87ff2e1fe9eaa5'
                    }
                    'atf-stry0015312-capability-linked-app-check': {
                        table: 'sys_atf_step'
                        id: '21ff9018dd4a4720b0d697ae1e4b77e9'
                    }
                    'atf-stry0015315-capability-link-workspace-api': {
                        table: 'sys_atf_test'
                        id: '6e45c185b87f4987b7d13a3e4976c975'
                    }
                    'atf-stry0015315-capability-link-workspace-api-admin': {
                        table: 'sys_atf_step'
                        id: '40e4198696974eeda1e2eaadbc3b176c'
                    }
                    'atf-stry0015315-capability-link-workspace-api-check': {
                        table: 'sys_atf_step'
                        id: '0276054b9d16424ea928b1929473d46d'
                    }
                    'atf-stry0015315-capability-link-workspace-api-setup': {
                        table: 'sys_atf_step'
                        id: 'bd32c0e0bcbe4c5fb605652c2aa83fb5'
                    }
                    'atf-stry0015319-itsm-measure-seeds': {
                        table: 'sys_atf_test'
                        id: '0a3add913b2643e88a29c251b2ca728a'
                    }
                    'atf-stry0015319-itsm-measure-seeds-check': {
                        table: 'sys_atf_step'
                        id: '1dfab9ffd0d5417985130e9604ea124d'
                    }
                    'atf-stry0015320-measurement-seeds': {
                        table: 'sys_atf_test'
                        id: 'd3889f82df6341ba99f23b12813ed601'
                    }
                    'atf-stry0015320-measurement-seeds-step': {
                        table: 'sys_atf_step'
                        id: '29dd04f515344c35a79f0281b5b96dc8'
                    }
                    'atf-stry0015321-capability-measurement-validation': {
                        table: 'sys_atf_test'
                        id: '1fa0dd195a194eb28a7771c3582e4566'
                    }
                    'atf-stry0015321-capability-measurement-validation-admin': {
                        table: 'sys_atf_step'
                        id: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                    }
                    'atf-stry0015321-capability-measurement-validation-check': {
                        table: 'sys_atf_step'
                        id: '6dc45eaf30564634b7d8efbcad8eb9ab'
                    }
                    'atf-stry0015321-capability-measurement-validation-setup': {
                        table: 'sys_atf_step'
                        id: '0bdd02e8ffca41a4aaadd00988014fd5'
                    }
                    'atf-stry0015322-editable-measurement-target': {
                        table: 'sys_atf_test'
                        id: '5b64773041e1484698621e39af52dc22'
                    }
                    'atf-stry0015322-editable-measurement-target-admin': {
                        table: 'sys_atf_step'
                        id: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                    }
                    'atf-stry0015322-editable-measurement-target-check': {
                        table: 'sys_atf_step'
                        id: '77bf2da85649497fb1975cea45f1b37b'
                    }
                    'atf-stry0015322-editable-measurement-target-setup': {
                        table: 'sys_atf_step'
                        id: 'a43775aabf674351aebf5deb8e0157b5'
                    }
                    'atf-stry0015323-capability-measurement-seeds': {
                        table: 'sys_atf_test'
                        id: '9bfbf22404864e46a7c5c47eb542fd38'
                    }
                    'atf-stry0015323-capability-measurement-seeds-check': {
                        table: 'sys_atf_step'
                        id: '5e2e36924ae44635b3bb50555860bc97'
                    }
                    'atf-stry0015329-no-cross-scope-table-writes': {
                        table: 'sys_atf_test'
                        id: '5e59a2aa69dc461092acc7feab8603d9'
                    }
                    'atf-stry0015329-no-cross-scope-table-writes-check': {
                        table: 'sys_atf_step'
                        id: 'c3caed3712b64ea29427d6f1c7e89127'
                    }
                    'atf-stry0015334-fake-measure-table': {
                        table: 'sys_atf_test'
                        id: 'e57ca6616efa469d8cd0b14ba5e32bbf'
                    }
                    'atf-stry0015334-fake-measure-table-check': {
                        table: 'sys_atf_step'
                        id: '9408d380c54c4ec0b36fc9d04cdb14a6'
                    }
                    'atf-stry0015336-metric-engine': {
                        table: 'sys_atf_test'
                        id: '2ea3c0849a364a8eab864a8c44d5c2a1'
                    }
                    'atf-stry0015336-metric-engine-check': {
                        table: 'sys_atf_step'
                        id: '9afbdc46017848e38362f1516e8afb77'
                    }
                    'atf-stry0015337-glideaggregate-count': {
                        table: 'sys_atf_test'
                        id: 'a3b488706e6b4f42914f02ec4aad57dd'
                    }
                    'atf-stry0015337-glideaggregate-count-check': {
                        table: 'sys_atf_step'
                        id: 'e0263c79f96e44d0b629fe0805063ca5'
                    }
                    'atf-stry0015338-lookback-window': {
                        table: 'sys_atf_test'
                        id: 'e21ceac3614649d8a76461045b713be9'
                    }
                    'atf-stry0015338-lookback-window-check': {
                        table: 'sys_atf_step'
                        id: 'f578325ab57e436985380f67321f3b4a'
                    }
                    'atf-stry0015339-one-result-per-capability': {
                        table: 'sys_atf_test'
                        id: '49016c968e3146638be1e830fd85cd70'
                    }
                    'atf-stry0015339-one-result-per-capability-check': {
                        table: 'sys_atf_step'
                        id: '00813645c08d4684bb3d10dfa1b861d8'
                    }
                    'atf-stry0015341-measurement-errors': {
                        table: 'sys_atf_test'
                        id: '6b7c2b2080f148e19bd7c49d96a0329b'
                    }
                    'atf-stry0015341-measurement-errors-check': {
                        table: 'sys_atf_step'
                        id: '34e623d0f39049aebcb27286106e9c9c'
                    }
                    'atf-stry0015342-active-capabilities-only': {
                        table: 'sys_atf_test'
                        id: '8fb8cd5b7c834a25a493a595469c5726'
                    }
                    'atf-stry0015342-active-capabilities-only-check': {
                        table: 'sys_atf_step'
                        id: 'c7b09df82ed24d08862df0ca230f25a7'
                    }
                    'atf-stry0015343-manual-list-count': {
                        table: 'sys_atf_test'
                        id: '1cb3b34cc2e84e508f7e19f90460bafd'
                    }
                    'atf-stry0015343-manual-list-count-check': {
                        table: 'sys_atf_step'
                        id: 'af747b2fd0ab4c429fa718e3aaf1ac7f'
                    }
                    'atf-stry0015344-measurement-help': {
                        table: 'sys_atf_test'
                        id: 'dbfe507748d541aaaa5fd90f9e95ac7d'
                    }
                    'atf-stry0015344-measurement-help-check': {
                        table: 'sys_atf_step'
                        id: '311d028c547743439115671f30ef2906'
                    }
                    'atf-stry0015345-actual-over-target-score': {
                        table: 'sys_atf_test'
                        id: 'f1589a5bf84e45269ccce312e3d72605'
                    }
                    'atf-stry0015345-actual-over-target-score-check': {
                        table: 'sys_atf_step'
                        id: 'effdb769a27d40c6b81182f426a6eff0'
                    }
                    'atf-stry0015347-licensed-not-installed-zero-score': {
                        table: 'sys_atf_test'
                        id: '87ace5fe16894bae8b1fd753155f5399'
                    }
                    'atf-stry0015347-licensed-not-installed-zero-score-check': {
                        table: 'sys_atf_step'
                        id: '2786a7806a454a0aa65f777090f0aa16'
                    }
                    'atf-stry0015348-not-measured-missing-data': {
                        table: 'sys_atf_test'
                        id: 'f571f3f1b5d84d08a12d056e24dad512'
                    }
                    'atf-stry0015348-not-measured-missing-data-check': {
                        table: 'sys_atf_step'
                        id: '218651b34ed541c490a64e8f38b01d6c'
                    }
                    'atf-stry0015350-score-formula-help': {
                        table: 'sys_atf_test'
                        id: '6f8fe08123df4c3b86a2f873051613e4'
                    }
                    'atf-stry0015350-score-formula-help-check': {
                        table: 'sys_atf_step'
                        id: '0fd42e31674a44078a15883326e4a96d'
                    }
                    'atf-stry0015351-scoring-unit-rules': {
                        table: 'sys_atf_test'
                        id: 'fd6cefe4d23546ab83265c460b39ee06'
                    }
                    'atf-stry0015351-scoring-unit-rules-check': {
                        table: 'sys_atf_step'
                        id: '623b0746fe59423c97438194ebfca793'
                    }
                    'atf-stry0015353-overall-score-exclusions': {
                        table: 'sys_atf_test'
                        id: '30df6b62016540beb5a422feb9665aaf'
                    }
                    'atf-stry0015353-overall-score-exclusions-check': {
                        table: 'sys_atf_step'
                        id: 'bb96debb00344e37b515c0ae49b51dfd'
                    }
                    'atf-stry0015355-overall-score-help': {
                        table: 'sys_atf_test'
                        id: 'f4e5cb51c3004bcea589c16b773bce3a'
                    }
                    'atf-stry0015355-overall-score-help-check': {
                        table: 'sys_atf_step'
                        id: '0d1ec79a7d73411aa408c1910b437bd1'
                    }
                    'atf-stry0015356-overall-score-example': {
                        table: 'sys_atf_test'
                        id: 'af5bd18e414049e987986dc4fc97245c'
                    }
                    'atf-stry0015356-overall-score-example-check': {
                        table: 'sys_atf_step'
                        id: '7718dbc1332f488b85b2197a08812b23'
                    }
                    'atf-stry0015358-empty-utilization-without-purchased': {
                        table: 'sys_atf_test'
                        id: '40f57db0ca1242f9967bb1cd7f74c370'
                    }
                    'atf-stry0015358-empty-utilization-without-purchased-check': {
                        table: 'sys_atf_step'
                        id: '46ef5739087841a1983a5f714eb1a687'
                    }
                    'atf-stry0015361-utilization-calculation': {
                        table: 'sys_atf_test'
                        id: 'f27f9ef74e154175873f444314f83365'
                    }
                    'atf-stry0015361-utilization-calculation-check': {
                        table: 'sys_atf_step'
                        id: '4934c09cdd60448f9bd4b49708fbd99f'
                    }
                    'atf-stry0015366-run-time-limit': {
                        table: 'sys_atf_test'
                        id: '6dc31f42b0074aa1b9d88fc7f2d2c54e'
                    }
                    'atf-stry0015366-run-time-limit-check': {
                        table: 'sys_atf_step'
                        id: '2078959c055541358619e1d71719ebf0'
                    }
                    'atf-stry0015414-gap-rules': {
                        table: 'sys_atf_test'
                        id: 'c1ab082b9cf74536b1c9820f3db8e148'
                    }
                    'atf-stry0015414-gap-rules-step': {
                        table: 'sys_atf_step'
                        id: 'e0d266a805464457ae56c0ad7f1982d7'
                    }
                    'atf-stry0015415-low-volume-flag': {
                        table: 'sys_atf_test'
                        id: '0a9d2bb79cb34bf096da109fb7f8d493'
                    }
                    'atf-stry0015415-owner-check': {
                        table: 'sys_atf_step'
                        id: '7f2f0270a549469b917621ff4db8c6b6'
                    }
                    'atf-stry0015415-owner-user': {
                        table: 'sys_atf_step'
                        id: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                    }
                    'atf-stry0015415-setup': {
                        table: 'sys_atf_step'
                        id: '243ac562f69447a28820849cbc09194a'
                    }
                    'atf-stry0015415-viewer-check': {
                        table: 'sys_atf_step'
                        id: '4ba4788191594989b75fc739ef27be0a'
                    }
                    'atf-stry0015415-viewer-user': {
                        table: 'sys_atf_step'
                        id: 'cdab4df13b02482d898c51a49a421517'
                    }
                    'atf-stry0015416-important-objective': {
                        table: 'sys_atf_test'
                        id: '85bf4f9a18a2414eb54d2d9e41ce07e0'
                    }
                    'atf-stry0015416-owner-check': {
                        table: 'sys_atf_step'
                        id: '15a8041945294632af10ba77f551951c'
                    }
                    'atf-stry0015416-owner-user': {
                        table: 'sys_atf_step'
                        id: 'e0589836335d4502b1e75d7d09e90d97'
                    }
                    'atf-stry0015416-setup': {
                        table: 'sys_atf_step'
                        id: '88596253897241ce90eb78fa9a28354d'
                    }
                    'atf-stry0015417-high-usage-gap-run': {
                        table: 'sys_atf_test'
                        id: '5c57002ec2dc4aaab25946c6b850ebae'
                    }
                    'atf-stry0015417-high-usage-gap-run-step': {
                        table: 'sys_atf_step'
                        id: '178b8f5ab67f400dac50b8641468b8be'
                    }
                    'atf-stry0015417-high-usage-rule': {
                        table: 'sys_atf_test'
                        id: 'bf0497efaebf4eab94d96123a742880e'
                    }
                    'atf-stry0015417-high-usage-rule-step': {
                        table: 'sys_atf_step'
                        id: 'b2f8a0c8f2a74f878ee96a6cbcf2f8ea'
                    }
                    'atf-stry0015418-weak-outcome': {
                        table: 'sys_atf_test'
                        id: '345699c31df4407090de89fab8854144'
                    }
                    'atf-stry0015418-weak-outcome-step': {
                        table: 'sys_atf_step'
                        id: '55e5ec8ad30d41f69bec0aaa6d8941a2'
                    }
                    'atf-stry0015419-low-volume': {
                        table: 'sys_atf_test'
                        id: '633045eac82b48aa9fdb0eaca40d0d0c'
                    }
                    'atf-stry0015419-low-volume-step': {
                        table: 'sys_atf_step'
                        id: '4e24048bf6b74a54a9facfdfbcfcca2e'
                    }
                    'atf-stry0015420-adoption-potential': {
                        table: 'sys_atf_test'
                        id: '3a80675f8b4a4741abcdab3a0b91d244'
                    }
                    'atf-stry0015420-adoption-potential-step': {
                        table: 'sys_atf_step'
                        id: '2c5bc2b7f93348fdb1d7f07dc1eeb85e'
                    }
                    'atf-stry0015428-two-run-duplicate': {
                        table: 'sys_atf_test'
                        id: '8fd36d40c88e44fda87e0d134ddb4e58'
                    }
                    'atf-stry0015428-two-run-duplicate-step': {
                        table: 'sys_atf_step'
                        id: '52188ef787c245c5a946360c370e351e'
                    }
                    'atf-stry0015430-priority-without-outcome': {
                        table: 'sys_atf_test'
                        id: 'b04348d33ad74854a72d6b0803d3d29f'
                    }
                    'atf-stry0015430-priority-without-outcome-step': {
                        table: 'sys_atf_step'
                        id: '3f80885f986f49a5b635155d3ade9faf'
                    }
                    'atf-stry0015431-outcome-impact-mapping': {
                        table: 'sys_atf_test'
                        id: 'b3d08358360b478e92cb418c1c131f54'
                    }
                    'atf-stry0015431-outcome-impact-mapping-step': {
                        table: 'sys_atf_step'
                        id: 'b0c080d04e6e42f0a8a196631444f310'
                    }
                    'atf-stry0015432-priority-reason': {
                        table: 'sys_atf_test'
                        id: '66e649f1765e48039580675ae1e776e6'
                    }
                    'atf-stry0015432-priority-reason-step': {
                        table: 'sys_atf_step'
                        id: 'e503ca9a1c7e423bbc22b3f015df4792'
                    }
                    'atf-stry0015433-recalculate-manual-edits': {
                        table: 'sys_atf_test'
                        id: '7ab91faf77c64097ab852b0c7e7cd42c'
                    }
                    'atf-stry0015433-recalculate-manual-edits-step': {
                        table: 'sys_atf_step'
                        id: '4a6fd9efc05144438e3dd0c77f8081a0'
                    }
                    'atf-stry0015434-admin-user': {
                        table: 'sys_atf_step'
                        id: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                    }
                    'atf-stry0015434-check': {
                        table: 'sys_atf_step'
                        id: 'e63f58f9cebd46a9b9d7782e5cb33f2a'
                    }
                    'atf-stry0015434-priority-weights': {
                        table: 'sys_atf_test'
                        id: '12444cfbf2aa4a8791e19ab641bcef2e'
                    }
                    'atf-stry0015436-analyst-user': {
                        table: 'sys_atf_step'
                        id: '3c13f5a1b5da4d34947ee374445e963e'
                    }
                    'atf-stry0015436-check': {
                        table: 'sys_atf_step'
                        id: '6de099a2ecff4be39a5d04bf2a2d7a3f'
                    }
                    'atf-stry0015436-opportunity-states': {
                        table: 'sys_atf_test'
                        id: 'b598d9ea190a4a9bbb3e9600f508aa90'
                    }
                    'atf-stry0015436-setup': {
                        table: 'sys_atf_step'
                        id: 'a4448bfce0994e99afc0c0b16678cd1f'
                    }
                    'atf-stry0015437-aisha-user': {
                        table: 'sys_atf_step'
                        id: '06959aea91f3452ea18b098d26391248'
                    }
                    'atf-stry0015437-analyst-user': {
                        table: 'sys_atf_step'
                        id: 'aae0c54bb4c54b08903fa0d4574628cd'
                    }
                    'atf-stry0015437-assign-opportunity': {
                        table: 'sys_atf_test'
                        id: '913432b359664fa5ac8bf13df654ef06'
                    }
                    'atf-stry0015437-check': {
                        table: 'sys_atf_step'
                        id: 'c568d40524bf4b92921b89bd587b6c37'
                    }
                    'atf-stry0015437-viewer-user': {
                        table: 'sys_atf_step'
                        id: 'a31fd34d85194f29bbcfa6e207c6c210'
                    }
                    'atf-stry0015438-analyst-user': {
                        table: 'sys_atf_step'
                        id: '189e47191ad84efebf8c1c785d679139'
                    }
                    'atf-stry0015438-check': {
                        table: 'sys_atf_step'
                        id: '8cb35817dfb846aaa89c5746d3125a36'
                    }
                    'atf-stry0015438-mandatory-rejection': {
                        table: 'sys_atf_test'
                        id: 'b4ba2090ccb24871ac632f482a05c14b'
                    }
                    'atf-stry0015439-owner-check': {
                        table: 'sys_atf_step'
                        id: 'cd4bc206c6bc4238843319ab18c909a5'
                    }
                    'atf-stry0015439-owner-user': {
                        table: 'sys_atf_step'
                        id: 'a012b987fbf84f3e99559e72cc01da14'
                    }
                    'atf-stry0015439-readonly-opportunities': {
                        table: 'sys_atf_test'
                        id: '85662ad18f214f2d9b7441fd3fa6017a'
                    }
                    'atf-stry0015439-setup': {
                        table: 'sys_atf_step'
                        id: '4184f0a8c2d84d2f8e9b8d9e595320d1'
                    }
                    'atf-stry0015439-viewer-check': {
                        table: 'sys_atf_step'
                        id: '93db3e2e57d24ad5bdcf0a35aca4cc64'
                    }
                    'atf-stry0015439-viewer-user': {
                        table: 'sys_atf_step'
                        id: '2601896be771458e82e3a4b0e41d883e'
                    }
                    'atf-stry0015440-analyst-setup': {
                        table: 'sys_atf_step'
                        id: 'c0d449bfeb134e41a4ca701d920609b4'
                    }
                    'atf-stry0015440-analyst-ui': {
                        table: 'sys_atf_step'
                        id: '9f41706713ff4583a8b107d4ad4302c9'
                    }
                    'atf-stry0015440-analyst-user': {
                        table: 'sys_atf_step'
                        id: '35d96045286d4770b821e812ccc81a10'
                    }
                    'atf-stry0015440-analyst-verify': {
                        table: 'sys_atf_step'
                        id: 'a29cfd922fe34848a17ae8868e648721'
                    }
                    'atf-stry0015440-opportunity-analyst': {
                        table: 'sys_atf_test'
                        id: 'cf0ed311021c4bc9ab7a1a2a6e0a7e0d'
                    }
                    'atf-stry0015440-opportunity-viewer': {
                        table: 'sys_atf_test'
                        id: 'e12785465b664fa2a96272be24ac776f'
                    }
                    'atf-stry0015440-viewer-setup': {
                        table: 'sys_atf_step'
                        id: 'a2d248a6e6cf438f89f0a684607bb8f2'
                    }
                    'atf-stry0015440-viewer-ui': {
                        table: 'sys_atf_step'
                        id: '015b552bd7ca465f90f02b607fc63962'
                    }
                    'atf-stry0015440-viewer-user': {
                        table: 'sys_atf_step'
                        id: 'e74952c652c542c3829d82956db7d15c'
                    }
                    'atf-stry0015440-viewer-verify': {
                        table: 'sys_atf_step'
                        id: '578b9e12621d4076aff9bafb213d7720'
                    }
                    'atf-stry0015441-analyst-user': {
                        table: 'sys_atf_step'
                        id: 'c423ed9adfb94825b260df19eb8d8bf5'
                    }
                    'atf-stry0015441-check': {
                        table: 'sys_atf_step'
                        id: '0c45101e81da49a88d8bf2a952109333'
                    }
                    'atf-stry0015441-notes-activity': {
                        table: 'sys_atf_test'
                        id: '869033f254fa45faba84a47bf84df9eb'
                    }
                    'atf-stry0015441-setup': {
                        table: 'sys_atf_step'
                        id: '830c00187ee04b3a8ca93c7fa272330e'
                    }
                    'atf-stry0015451-status-lifecycle': {
                        table: 'sys_atf_test'
                        id: 'e88e5ae815c54852b93917b632da6147'
                    }
                    'atf-stry0015451-status-lifecycle-step': {
                        table: 'sys_atf_step'
                        id: 'eef241344c164c789fa7fbf8753c0b3e'
                    }
                    'atf-stry0015457-weekly-schedule-access': {
                        table: 'sys_atf_test'
                        id: 'e2914d7cbf57463fa1bb537b1225f3b0'
                    }
                    'atf-stry0015457-weekly-schedule-admin': {
                        table: 'sys_atf_step'
                        id: 'e7e8bac1f5734576ad8c996217619bc2'
                    }
                    'atf-stry0015457-weekly-schedule-admin-check': {
                        table: 'sys_atf_step'
                        id: 'aa2959b5b7ea4a51b0a0257c455c8025'
                    }
                    'atf-stry0015457-weekly-schedule-analyst': {
                        table: 'sys_atf_step'
                        id: '27cfc7dd11bb454e985ef1353b9948d4'
                    }
                    'atf-stry0015457-weekly-schedule-analyst-check': {
                        table: 'sys_atf_step'
                        id: 'e18548362e2f4017843c2ca74bdd2219'
                    }
                    'atf-stry0015461-empty-run-event': {
                        table: 'sys_atf_test'
                        id: 'e28828167f5143c3acd97ce276da6f7e'
                    }
                    'atf-stry0015461-empty-run-event-step': {
                        table: 'sys_atf_step'
                        id: '9518c34f3da24d2797e0d1bf7849521f'
                    }
                    'atf-suite-pivot-full-run': {
                        table: 'sys_atf_test_suite'
                        id: 'f57f431d57c142d1a84af623b24d6ae3'
                    }
                    'atf-suite-pivot-gap-rules': {
                        table: 'sys_atf_test_suite'
                        id: '754b8660c35a4141a7bc8fdc66d51972'
                    }
                    'atf-suite-pivot-gap-rules-story': {
                        table: 'sys_atf_test_suite'
                        id: 'c94c4fd9003348b895660a39b49317d1'
                    }
                    'atf-suite-pivot-outcomes': {
                        table: 'sys_atf_test_suite'
                        id: '25b154a1a32d4e9d89184b08dbd85301'
                    }
                    'atf-suite-pivot-regression': {
                        table: 'sys_atf_test_suite'
                        id: '9f968b8b02524f9ebb02f94be5906c34'
                    }
                    'atf-suite-pivot-scoring': {
                        table: 'sys_atf_test_suite'
                        id: 'fbb6d5e6c6f14957a8109a32a49fff3b'
                    }
                    'atf-suite-pivot-security': {
                        table: 'sys_atf_test_suite'
                        id: 'd7aab84877134d068a5c36fdc242b5dc'
                    }
                    'atf-weekly-assessment-overlap': {
                        table: 'sys_atf_test'
                        id: '755a0c512fbb4185950bbd29dd89aac9'
                    }
                    'atf-weekly-assessment-overlap-step': {
                        table: 'sys_atf_step'
                        id: '0e5a67f26a4a48c4b3b006ba114cf292'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'f0918765f8b240bf92054b27586857dd'
                    }
                    'br-assessment-validate': {
                        table: 'sys_script'
                        id: '54ce3ae748e34ce9873510a7189e8fee'
                    }
                    'br-capability-validate': {
                        table: 'sys_script'
                        id: 'd675635953714c45a6b4cca42127f7fd'
                    }
                    'br-gap-threshold-validation': {
                        table: 'sys_script'
                        id: '1b63c48a8d1c4f4aa6b7b117ae488252'
                    }
                    'br-opportunity-priority': {
                        table: 'sys_script'
                        id: 'e255a198aab74d1591028a0e125f3ac4'
                    }
                    'br-outcome-baseline-lock': {
                        table: 'sys_script'
                        id: 'bd119d2057534c34a236d8ae25879806'
                    }
                    'br-outcome-display-no-results': {
                        table: 'sys_script'
                        id: '16ff7c337ee546b58974c1f26147b124'
                    }
                    'br-result-validate': {
                        table: 'sys_script'
                        id: '9c8e70fe0b03450fb5abe25da3b08fed'
                    }
                    'br-roadmap-item-defaults-display': {
                        table: 'sys_script'
                        id: '99aab20322ea49b292d5c4d7dcc690ce'
                    }
                    'br-roadmap-item-defaults-insert': {
                        table: 'sys_script'
                        id: 'ebf6caf8d566419aafa590e3c9ae815e'
                    }
                    'br-roadmap-item-validate': {
                        table: 'sys_script'
                        id: '990301d7687845f3911975cdc39da7a9'
                    }
                    'br-security-test-defect': {
                        table: 'sys_script'
                        id: 'd3189418744a49e89038f0de3d285440'
                    }
                    'capability-related-list-outcomes': {
                        table: 'sys_ui_related_list_entry'
                        id: '99baa950b2e9457ba5c1fe1b6126269d'
                    }
                    'capability-related-lists': {
                        table: 'sys_ui_related_list'
                        id: 'f1c3f75c4e554e5393151dfa4b41d5fe'
                    }
                    clear_filter_on_table_change: {
                        table: 'sys_script'
                        id: 'db3dd5a64fb64eb3aa0ea6a1c9e899b9'
                    }
                    'cs-capability-linked-app-guidance-licensed': {
                        table: 'sys_script_client'
                        id: 'c82f0ff77c484f0e9722bc3230b248ab'
                    }
                    'cs-capability-linked-app-guidance-link': {
                        table: 'sys_script_client'
                        id: '652872369acb4e22b9de075ddff6ba78'
                    }
                    'cs-capability-linked-app-guidance-load': {
                        table: 'sys_script_client'
                        id: '97e9dfa8be7b47d8a92f7ee9036f10db'
                    }
                    'cs-capability-linked-app-guidance-submit': {
                        table: 'sys_script_client'
                        id: '21204f0172cf4472b03f5a73b34d57a5'
                    }
                    'cs-opportunity-rejection-submit': {
                        table: 'sys_script_client'
                        id: 'adb352eefffc4509879e84046b961c0a'
                    }
                    'cs-opportunity-state-flow': {
                        table: 'sys_script_client'
                        id: '7287feeb46e044ab8174fcf24adfe8a1'
                    }
                    'dp-opportunity-rejected': {
                        table: 'sys_data_policy2'
                        id: '0f8f9ccb13ba479c996afc430eb4d048'
                    }
                    'dp-opportunity-rejected-reason': {
                        table: 'sys_data_policy_rule'
                        id: 'da8f1ec878a049cc920fe9ac3751f5b8'
                    }
                    'email-run-complete': {
                        table: 'sysevent_email_action'
                        id: 'cbfe7706cf9e4ae996821a40a1202d25'
                    }
                    'email-run-failed': {
                        table: 'sysevent_email_action'
                        id: '529fcf16aca14c7c884c548a3a04beaf'
                    }
                    'email-support-request': {
                        table: 'sysevent_email_action'
                        id: 'cb5221db5ff2442fa76634a95442be8b'
                    }
                    'event-run-assessment': {
                        table: 'sysevent_register'
                        id: '37b4a3a1b31c40a6bea376fa3cf897f1'
                    }
                    'event-run-complete': {
                        table: 'sysevent_register'
                        id: 'e01e340f5747412dbe9d5e92d240275b'
                    }
                    'event-run-failed': {
                        table: 'sysevent_register'
                        id: '029dc37ba9a844308a5d8fc81b74d45c'
                    }
                    'event-support-request': {
                        table: 'sysevent_register'
                        id: '886ce58626264294b9b6c53f35996013'
                    }
                    'mail-script-run-email': {
                        table: 'sys_script_email'
                        id: '8b24a62eaede4dc992eab96d3895b12b'
                    }
                    'mail-script-support-email': {
                        table: 'sys_script_email'
                        id: '8397beb1cd2a46f68028cac3e5d139a6'
                    }
                    measure_filter_onload_script: {
                        table: 'sys_script_client'
                        id: '7d3a5458a260404a9e8d1ce11269f784'
                    }
                    measure_table_onchange_script: {
                        table: 'sys_script_client'
                        id: '2f8d40022b944db3bee48139cb500806'
                    }
                    'opportunity-related-list-roadmap-items': {
                        table: 'sys_ui_related_list_entry'
                        id: '3b37b036b8aa451cb1aa137b6a9c8794'
                    }
                    'opportunity-related-lists': {
                        table: 'sys_ui_related_list'
                        id: '96a24aab77db4eeca7fe6bc7d796d4e7'
                    }
                    'outcome-related-list-results': {
                        table: 'sys_ui_related_list_entry'
                        id: '65fb81ddf51140759b1d8a61bff27ca4'
                    }
                    'outcome-related-lists': {
                        table: 'sys_ui_related_list'
                        id: '8a572f99f0cb444bbcc4cd21775e7549'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '96a7857d9dc642e591d1491c9aa06c55'
                    }
                    'pivot-admin-guide-read': {
                        table: 'sys_security_acl'
                        id: 'c129840b832e40b4a587008c801b466f'
                    }
                    'pivot-job-assessment': {
                        table: 'sysauto_script'
                        id: 'b70d15fc93ef47a2b7f3af55a10f6e0e'
                    }
                    'pivot-job-discovery': {
                        table: 'sysauto_script'
                        id: 'f61e02c0b75f4981ac9c9ca4599c40c5'
                    }
                    'pivot-job-weekly-assessment': {
                        table: 'sysauto_script'
                        id: '77843af778b5490eb3f20d46c4b09c5d'
                    }
                    'pivot-login-widget': {
                        table: 'sp_widget'
                        id: '55e6dbb73789459f950194b0c760a49c'
                    }
                    'pivot-menu': {
                        table: 'sys_app_application'
                        id: 'b8acb94ad60b40e4b42fffad35af63d2'
                    }
                    'pivot-module-ai-usage': {
                        table: 'sys_app_module'
                        id: '36e45710c5c04430af784eef2f7a66e4'
                    }
                    'pivot-module-app-privacy-policy': {
                        table: 'sys_app_module'
                        id: 'f295e03ed07d47b2847b487fd552a3ca'
                    }
                    'pivot-module-assessments': {
                        table: 'sys_app_module'
                        id: 'cee5dcc815eb48298face1806b65c2f4'
                    }
                    'pivot-module-cap-apps': {
                        table: 'sys_app_module'
                        id: '6b6b648a2bb44867bc9e7bb88c75d027'
                    }
                    'pivot-module-cap-licences': {
                        table: 'sys_app_module'
                        id: '473ea2cca2eb427d83497149ff7cc864'
                    }
                    'pivot-module-cap-not-found': {
                        table: 'sys_app_module'
                        id: '420407ced50648009ba5ad960addce3a'
                    }
                    'pivot-module-cap-plugins': {
                        table: 'sys_app_module'
                        id: '925d9697a86c4debaece93c933df0507'
                    }
                    'pivot-module-capabilities': {
                        table: 'sys_app_module'
                        id: 'b00f167d2b854011a41b5f7c34982e9c'
                    }
                    'pivot-module-gap-resolved': {
                        table: 'sys_app_module'
                        id: 'd73169014e0f460782bf9f5f98d5f615'
                    }
                    'pivot-module-my-opportunities': {
                        table: 'sys_app_module'
                        id: '19a12ef18d9a4347b3d8e02fcf41e680'
                    }
                    'pivot-module-needs-mapping': {
                        table: 'sys_app_module'
                        id: 'ad4315a2e9ed4b85a8fb133bca52bcf0'
                    }
                    'pivot-module-opportunities': {
                        table: 'sys_app_module'
                        id: '765feb17c5eb4243811fbe4a22607636'
                    }
                    'pivot-module-outcomes': {
                        table: 'sys_app_module'
                        id: '3872b3d04cc349df8739e2587e85db35'
                    }
                    'pivot-module-portal': {
                        table: 'sys_app_module'
                        id: 'c987df9f207d4132a1bfcd2a9a58a537'
                    }
                    'pivot-module-properties': {
                        table: 'sys_app_module'
                        id: '121ffc02c2e74189a612caaa80105bb1'
                    }
                    'pivot-module-security-defects': {
                        table: 'sys_app_module'
                        id: 'df6119ade4984252b586759bf3908e0d'
                    }
                    'pivot-module-security-test-logs': {
                        table: 'sys_app_module'
                        id: '57df5665068c4a6a946723440164ea49'
                    }
                    'pivot-module-setup-separator': {
                        table: 'sys_app_module'
                        id: '1d53f750b68947c7988d9cb6e5a451ae'
                    }
                    'pivot-module-support-requests': {
                        table: 'sys_app_module'
                        id: 'b1b6ce2d9b4844dd81ed3b213ca56aac'
                    }
                    'pivot-module-weekly-schedule': {
                        table: 'sys_app_module'
                        id: 'cda414a062004a949304a09f57b9b3ba'
                    }
                    'pivot-module-workspace': {
                        table: 'sys_app_module'
                        id: '5702a5181e094ead967f169e2ea7f8de'
                    }
                    'pivot-plugins-page-read': {
                        table: 'sys_security_acl'
                        id: '39621f99ab0641759dfd7a02c481b2ee'
                    }
                    'pivot-portal': {
                        table: 'sp_portal'
                        id: '0fe1a93559c44ef2858726304563daaf'
                    }
                    'pivot-portal-dependency': {
                        table: 'sp_dependency'
                        id: 'daa1773daabd4aa4a8b946497aa4e1ae'
                        deleted: true
                    }
                    'pivot-portal-home-column': {
                        table: 'sp_column'
                        id: '37161d0e2cdc47deb8a2bd066bffa579'
                    }
                    'pivot-portal-home-container': {
                        table: 'sp_container'
                        id: 'f6852e36670e4b58bab1e14d2e07c491'
                    }
                    'pivot-portal-home-instance': {
                        table: 'sp_instance'
                        id: 'fb96e32061a1425d9ac9283b9945d80b'
                    }
                    'pivot-portal-home-row': {
                        table: 'sp_row'
                        id: 'ccddd46c42d64d5a9218512233216058'
                    }
                    'pivot-portal-js-include': {
                        table: 'sp_js_include'
                        id: '84560a97bd294bf4ac9f669705444cf1'
                        deleted: true
                    }
                    'pivot-portal-login-column': {
                        table: 'sp_column'
                        id: 'a87395ec695c451998c5ab93b47190e1'
                    }
                    'pivot-portal-login-container': {
                        table: 'sp_container'
                        id: 'dc040cefccd24e799ba7825207692bee'
                    }
                    'pivot-portal-login-instance': {
                        table: 'sp_instance'
                        id: '390a09f6557f41488b473f67eeb582c6'
                    }
                    'pivot-portal-login-row': {
                        table: 'sp_row'
                        id: '34b64c39798a4b0a9b9e4859f82c0efd'
                    }
                    'pivot-portal-theme': {
                        table: 'sp_theme'
                        id: '29b04d787025485d80834d4ec0c1ee89'
                    }
                    'pivot-portal-ui-script': {
                        table: 'sys_ui_script'
                        id: 'f756837d8f324af9bfc13f7052815019'
                    }
                    'pivot-portal-widget': {
                        table: 'sp_widget'
                        id: 'ac2a1900921f428095c7612d05d17f9e'
                    }
                    'pivot-user-guide-read': {
                        table: 'sys_security_acl'
                        id: '19f5c8daa9284bd794a16bea61e70c40'
                    }
                    'pivot-workspace-page-read': {
                        table: 'sys_security_acl'
                        id: 'dab42fddd09945d9a3df99fac83d0e53'
                    }
                    'pivot-xscope-read-alm_asset': {
                        table: 'sys_scope_privilege'
                        id: '523b152a2fcc1310d2a0d68fcea4e3a0'
                    }
                    'pivot-xscope-read-cab_meeting': {
                        table: 'sys_scope_privilege'
                        id: '9a3b152a2fcc1310d2a0d68fcea4e3b0'
                    }
                    'pivot-xscope-read-change_request': {
                        table: 'sys_scope_privilege'
                        id: '9e3b152a2fcc1310d2a0d68fcea4e3bd'
                    }
                    'pivot-xscope-read-cmdb_ci': {
                        table: 'sys_scope_privilege'
                        id: 'd3c84fb72b87467e8184f4c474062a74'
                    }
                    'pivot-xscope-read-em_alert': {
                        table: 'sys_scope_privilege'
                        id: '223b552a2fcc1310d2a0d68fcea4e309'
                    }
                    'pivot-xscope-read-incident': {
                        table: 'sys_scope_privilege'
                        id: 'ae3b552a2fcc1310d2a0d68fcea4e31d'
                    }
                    'pivot-xscope-read-license_details': {
                        table: 'sys_scope_privilege'
                        id: '8a326d50948546cbacd1efdde4f608d7'
                    }
                    'pivot-xscope-read-pm_project': {
                        table: 'sys_scope_privilege'
                        id: '223b552a2fcc1310d2a0d68fcea4e357'
                    }
                    'pivot-xscope-read-problem': {
                        table: 'sys_scope_privilege'
                        id: '263b552a2fcc1310d2a0d68fcea4e34b'
                    }
                    'pivot-xscope-read-resource_plan': {
                        table: 'sys_scope_privilege'
                        id: '2a3b552a2fcc1310d2a0d68fcea4e380'
                    }
                    'pivot-xscope-read-rm_story': {
                        table: 'sys_scope_privilege'
                        id: '5a3b152a2fcc1310d2a0d68fcea4e37f'
                    }
                    'pivot-xscope-read-sc_req_item': {
                        table: 'sys_scope_privilege'
                        id: '2a3b552a2fcc1310d2a0d68fcea4e38c'
                    }
                    'pivot-xscope-read-sn_customerservice_case': {
                        table: 'sys_scope_privilege'
                        id: 'e23b152a2fcc1310d2a0d68fcea4e3f5'
                    }
                    'pivot-xscope-read-sn_sub_man_st_subscription_overview': {
                        table: 'sys_scope_privilege'
                        id: 'a1aa6f0e2f885750d2a0d68fcea4e396'
                    }
                    'pivot-xscope-read-subscription_entitlement': {
                        table: 'sys_scope_privilege'
                        id: '29c4ac5f8c864d7c810b9acd2a07d4e5'
                    }
                    'pivot-xscope-read-sys_cs_conversation': {
                        table: 'sys_scope_privilege'
                        id: '623b552a2fcc1310d2a0d68fcea4e3e3'
                    }
                    'pivot-xscope-read-sys_plugins': {
                        table: 'sys_scope_privilege'
                        id: '4e23b07f2f9cd310d2a0d68fcea4e3b4'
                    }
                    'pivot-xscope-read-sys_store_app': {
                        table: 'sys_scope_privilege'
                        id: '61aa6f0e2f885750d2a0d68fcea4e3f3'
                    }
                    'pivot-xscope-read-task': {
                        table: 'sys_scope_privilege'
                        id: 'a00b8f4a61994a3393a3351e4ace4a58'
                    }
                    'pivot-xscope-read-time_card': {
                        table: 'sys_scope_privilege'
                        id: 'e63b552a2fcc1310d2a0d68fcea4e3cd'
                    }
                    'pivot-xscope-read-ua_app_family': {
                        table: 'sys_scope_privilege'
                        id: '9b4189c139254b6c8c0a0dfd7d0b357a'
                    }
                    'pivot-xscope-read-v_plugin': {
                        table: 'sys_scope_privilege'
                        id: '7269194580be4710942668b20e89a522'
                    }
                    'pivot/pivot.css': {
                        table: 'sys_ux_theme_asset'
                        id: '511202a25bf14cf6b9e3eb75bacdf477'
                        deleted: true
                    }
                    'pivot\\pivot.css': {
                        table: 'sys_ux_theme_asset'
                        id: 'ab86356ae8b84fbe9bbf4a796e633176'
                        deleted: true
                    }
                    'prop-admin-group': {
                        table: 'sys_properties'
                        id: '69dd49f414cc4241b0fa39cd4eeaa52a'
                    }
                    'prop-ai-enabled': {
                        table: 'sys_properties'
                        id: '5191e83369374a71a22419bbe44a76dc'
                    }
                    'prop-default-days-back': {
                        table: 'sys_properties'
                        id: '9675569430f344d2b05f4dfcb699420e'
                    }
                    'prop-gap-high-usage-threshold': {
                        table: 'sys_properties'
                        id: '42e7faf480734b0fb66f669b9b090ab3'
                    }
                    'prop-gap-rule-config': {
                        table: 'sys_properties'
                        id: 'da03e749d0124ec486edceea0432c48e'
                    }
                    'prop-high-usage-threshold': {
                        table: 'sys_properties'
                        id: 'fd33216e85e843428ad3b841477afc22'
                    }
                    'prop-log-level': {
                        table: 'sys_properties'
                        id: '079e914927a24e30996fff38c781e30a'
                    }
                    'prop-low-score-threshold': {
                        table: 'sys_properties'
                        id: 'ea412c0a31a242f5a275d91fdadd4d6d'
                    }
                    'prop-max-run-minutes': {
                        table: 'sys_properties'
                        id: '7f30b70502b14f79b6373487f76459b6'
                    }
                    'prop-priority-next': {
                        table: 'sys_properties'
                        id: '32b04a75c6614f73a135462aa0303f1e'
                    }
                    'prop-priority-now': {
                        table: 'sys_properties'
                        id: 'bd5e5652c4814fa995d6a96976a282f9'
                    }
                    'prop-priority-weight-effort': {
                        table: 'sys_properties'
                        id: 'c2323706d9034afdbf17f7cc77b21018'
                    }
                    'prop-priority-weight-impact': {
                        table: 'sys_properties'
                        id: 'bbc21140ec304124b66e56a69b7f35c5'
                    }
                    'prop-priority-weight-value': {
                        table: 'sys_properties'
                        id: 'a855f753d1dd4aeabaa28178f1d983a6'
                    }
                    'prop-privacy-email': {
                        table: 'sys_properties'
                        id: 'b23d71d375c54fcb92766ea3b0c78f22'
                    }
                    'prop-slow-capability-seconds': {
                        table: 'sys_properties'
                        id: '10709f890d7b4405ae0fd1bf3c2ced54'
                    }
                    'prop-support-critical-email': {
                        table: 'sys_properties'
                        id: '6648729254c24e09a7e7b0c2da2156ba'
                    }
                    'prop-support-email': {
                        table: 'sys_properties'
                        id: '499f63cb2f4f4799b19194e7b1c3067c'
                    }
                    'prop-timed-run-threshold-minutes': {
                        table: 'sys_properties'
                        id: '311ea914d954408cae2da593da9f658e'
                    }
                    'prop-timing-log': {
                        table: 'sys_properties'
                        id: '6c438e088bff456a83b2631500e5e6c8'
                    }
                    'prop-utilization-threshold': {
                        table: 'sys_properties'
                        id: '9a8a67cc1bd946dbaf2b046290ab5cd0'
                    }
                    'rest-workspace': {
                        table: 'sys_ws_definition'
                        id: 'e1ad4de5cc504c4c863cb089f11bae0b'
                    }
                    'rest-workspace-action': {
                        table: 'sys_ws_operation'
                        id: 'c6f51455e87949778165821f6527e162'
                    }
                    'rest-workspace-analytics': {
                        table: 'sys_ws_operation'
                        id: 'ee468c4449294562a89b448e003cad08'
                    }
                    'rest-workspace-assessment': {
                        table: 'sys_ws_operation'
                        id: '3ca5e204f6e94a5e932cca0b771d7eb1'
                    }
                    'rest-workspace-assessment-results': {
                        table: 'sys_ws_operation'
                        id: '571a2ef77e4548dba2693a64680f6574'
                    }
                    'rest-workspace-assessments': {
                        table: 'sys_ws_operation'
                        id: '4453b621a6c14a0f88ef37014ed42b0d'
                    }
                    'rest-workspace-bootstrap': {
                        table: 'sys_ws_operation'
                        id: 'cf4ffbad96224c04959edbbc3a65195e'
                    }
                    'rest-workspace-capabilities': {
                        table: 'sys_ws_operation'
                        id: 'f98f283881ad46fca776a2790e634f6e'
                    }
                    'rest-workspace-capability': {
                        table: 'sys_ws_operation'
                        id: '1013fa74e7ab4abcb37ec378ad131c86'
                    }
                    'rest-workspace-dashboard': {
                        table: 'sys_ws_operation'
                        id: 'd0c5cd74807044ceba359b444728c607'
                    }
                    'rest-workspace-export': {
                        table: 'sys_ws_operation'
                        id: '916ed1236aba4ae698e13662846f2d1f'
                    }
                    'rest-workspace-notifications': {
                        table: 'sys_ws_operation'
                        id: 'c88f87d02be744758fd916e61e778f85'
                    }
                    'rest-workspace-opportunities': {
                        table: 'sys_ws_operation'
                        id: '3ed1b1349482499bbde485e1054daa99'
                    }
                    'rest-workspace-opportunity': {
                        table: 'sys_ws_operation'
                        id: 'eab441f8c49d4fb2816450b23fc08d1c'
                    }
                    'rest-workspace-outcome': {
                        table: 'sys_ws_operation'
                        id: '4d9cb1964ed145e59c29bee96956f199'
                    }
                    'rest-workspace-outcomes': {
                        table: 'sys_ws_operation'
                        id: 'cc00d81522104d1699500d0f48e639c7'
                    }
                    'rest-workspace-properties': {
                        table: 'sys_ws_operation'
                        id: '06c0959065ba400b8f6ecf7f60772ad4'
                    }
                    'rest-workspace-reports': {
                        table: 'sys_ws_operation'
                        id: 'b52474efed8642b486e7acd9ec9800e2'
                    }
                    'rest-workspace-roadmap': {
                        table: 'sys_ws_operation'
                        id: 'aceb0bf1475d428ab2c905d373e2d718'
                    }
                    'rest-workspace-search': {
                        table: 'sys_ws_operation'
                        id: '863ca12c1dc148c98d147969981e62bb'
                    }
                    'rest-workspace-v1': {
                        table: 'sys_ws_version'
                        id: '717724673d7a462d8ff814105000cea9'
                    }
                    'sa-run-assessment': {
                        table: 'sysevent_script_action'
                        id: 'b0eefb18e55142b1b532c4c7ca4d06a5'
                    }
                    'seed-capability-agile-development': {
                        table: 'x_enno_pivot_capability'
                        id: 'a951167504e145df9481df3f2d104944'
                    }
                    'seed-capability-asset-management': {
                        table: 'x_enno_pivot_capability'
                        id: 'f6c1829da8064eb19d0b34ee72cda2ca'
                    }
                    'seed-capability-change-advisory-board': {
                        table: 'x_enno_pivot_capability'
                        id: 'a2d3cbc0317e4fbb8c1639d17f2c0286'
                    }
                    'seed-capability-change-management': {
                        table: 'x_enno_pivot_capability'
                        id: '43b20c46de0b48c6bfed07e3b8e43046'
                    }
                    'seed-capability-conversation-builder': {
                        table: 'x_enno_pivot_capability'
                        id: 'bcab5a88dc464b4898f990e0179b1c43'
                    }
                    'seed-capability-csm': {
                        table: 'x_enno_pivot_capability'
                        id: '4b80921f066c448b910767c9777f49db'
                    }
                    'seed-capability-customer-service-management': {
                        table: 'x_enno_pivot_capability'
                        id: '29e3a248a19d49fba6808e1ffbd5f294'
                    }
                    'seed-capability-discovery': {
                        table: 'x_enno_pivot_capability'
                        id: '0ce47ca84fac4425acc5aa1a190653aa'
                    }
                    'seed-capability-hardware-asset-management': {
                        table: 'x_enno_pivot_capability'
                        id: 'fc2a43e815f54290a1ed125093cfd759'
                    }
                    'seed-capability-hr-lifecycle-events': {
                        table: 'x_enno_pivot_capability'
                        id: '2e97e0d3dde84ac9ae938ce8b6485e3a'
                    }
                    'seed-capability-hr-service-delivery': {
                        table: 'x_enno_pivot_capability'
                        id: '864a249d9d5944e192c64eee0867dfe2'
                    }
                    'seed-capability-hr-service-portal': {
                        table: 'x_enno_pivot_capability'
                        id: '3d36b6eba2cb45d09a3c2e796c0402d0'
                    }
                    'seed-capability-incident': {
                        table: 'x_enno_pivot_capability'
                        id: '03c82277fb0c44dd89e34796ca8f228e'
                    }
                    'seed-capability-major-incident-management': {
                        table: 'x_enno_pivot_capability'
                        id: '0518f9f1f1274b6184f30f93e3ba3316'
                    }
                    'seed-capability-problem': {
                        table: 'x_enno_pivot_capability'
                        id: '962722e560cd4f45870bc0e4156a40cd'
                    }
                    'seed-capability-project-management': {
                        table: 'x_enno_pivot_capability'
                        id: 'eb9aca4982bd4c9db54e8327c7e1f81d'
                    }
                    'seed-capability-resource-management': {
                        table: 'x_enno_pivot_capability'
                        id: 'd654c79499584fb091eb9584ded1be28'
                    }
                    'seed-capability-service-catalog': {
                        table: 'x_enno_pivot_capability'
                        id: 'ef059f207e87462a865636ba3d9ac5a8'
                    }
                    'seed-capability-service-mapping': {
                        table: 'x_enno_pivot_capability'
                        id: 'e58edd96a8884c97a4d3f62d6a33fbdf'
                    }
                    'seed-capability-service-watch': {
                        table: 'x_enno_pivot_capability'
                        id: '8baf2dc3eb6e492e851294c28055d9c8'
                    }
                    'seed-capability-software-asset-management': {
                        table: 'x_enno_pivot_capability'
                        id: '9b94391398cb458faf8e23135baed089'
                    }
                    'seed-capability-time-card': {
                        table: 'x_enno_pivot_capability'
                        id: 'cf6690a5aa264fa4b2ff59263baa62f0'
                    }
                    'si-opportunity-refqual': {
                        table: 'sys_script_include'
                        id: '6d35717a655b4621a7e33adeb5ee6df8'
                    }
                    'si-pivot-ai': {
                        table: 'sys_script_include'
                        id: '8866fd55f57347228474d07d5108310b'
                    }
                    'si-pivot-assessment': {
                        table: 'sys_script_include'
                        id: '9e1896989e614bd4bf3769a8a167983f'
                    }
                    'si-pivot-gap-rules': {
                        table: 'sys_script_include'
                        id: '2722d6d4f7fb472e984d59f05bc5815a'
                    }
                    'si-pivot-metric-engine': {
                        table: 'sys_script_include'
                        id: '6482c3bb764a45dea15eab947e3f6559'
                    }
                    'si-pivot-outcome-engine': {
                        table: 'sys_script_include'
                        id: 'c4a528f8b6054cec9810c449f5310a0f'
                    }
                    'si-pivot-roadmap': {
                        table: 'sys_script_include'
                        id: '48846a59fc7c4fbba6869ace581507fb'
                    }
                    src_server_pivot_ai_ts: {
                        table: 'sys_module'
                        id: 'a157ca8a48c44725bf59857be4299d6a'
                    }
                    'src_server_pivot_api-read_ts': {
                        table: 'sys_module'
                        id: '634b945ea9f84927877b8761c3c7d960'
                    }
                    src_server_pivot_assessment_ts: {
                        table: 'sys_module'
                        id: 'cb1759e39e104df69041b9681b8d5198'
                    }
                    'src_server_pivot_business-rules_ts': {
                        table: 'sys_module'
                        id: '427376b9d32c4976ad703910ffe0c806'
                    }
                    src_server_pivot_discovery_ts: {
                        table: 'sys_module'
                        id: 'fbe2069723db4c049fefbad765de4bce'
                    }
                    src_server_pivot_gaps_ts: {
                        table: 'sys_module'
                        id: '46585f9aaf8a4f448850ae68f629e937'
                    }
                    'src_server_pivot_metric-engine_ts': {
                        table: 'sys_module'
                        id: 'a41e94399a104e2badab0f0b5a288164'
                    }
                    'src_server_pivot_outcome-engine_ts': {
                        table: 'sys_module'
                        id: 'e77c2cb62d5649e79f0acb4d2e0adc1c'
                    }
                    src_server_pivot_roadmap_ts: {
                        table: 'sys_module'
                        id: '324b7e49f08e43a683ab6144243861b1'
                    }
                    src_server_pivot_rules_ts: {
                        table: 'sys_module'
                        id: 'de182cb60ab14d978a24810611df0066'
                    }
                    src_server_pivot_support_ts: {
                        table: 'sys_module'
                        id: '28f89a2741eb41c28008de22dc8c5693'
                    }
                    'src_server_pivot_workspace-api_ts': {
                        table: 'sys_module'
                        id: '487af0a88f9640e9bb6cc1a995fbc57b'
                    }
                    'style-outcome-below_target': {
                        table: 'sys_ui_style'
                        id: '79a7e449237f478790e012d456427f0f'
                    }
                    'style-outcome-improved': {
                        table: 'sys_ui_style'
                        id: 'dd98259b68a14b28a68a43610530d349'
                    }
                    'style-outcome-not_measured': {
                        table: 'sys_ui_style'
                        id: '38122d42ce8c497382db8202e0b9f6f4'
                    }
                    'style-outcome-on_target': {
                        table: 'sys_ui_style'
                        id: 'ba2237be75914914a2da82488d02abb1'
                    }
                    'style-outcome-result-below_target': {
                        table: 'sys_ui_style'
                        id: 'a424e1709a7a418395a7084bf00a5325'
                    }
                    'style-outcome-result-improved': {
                        table: 'sys_ui_style'
                        id: '2e84e0c97cac4b618d29c7a9ff8a458a'
                    }
                    'style-outcome-result-not_measured': {
                        table: 'sys_ui_style'
                        id: 'aab82c7292564d8f85e4a24235e94fd7'
                    }
                    'style-outcome-result-on_target': {
                        table: 'sys_ui_style'
                        id: '313eb354db1245c09489c9ae6fac5fec'
                    }
                    'ua-run-assessment-now': {
                        table: 'sys_ui_action'
                        id: '5d54632e693c46d98093fe46adf968f5'
                    }
                    validate_entitled_count: {
                        table: 'sys_script'
                        id: '928b0e91de6942659fc8c803931e0d81'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '001dcd110f524b00a7ef95a230e8b969'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0070333e74f54d72b6ae04f55c182ecb'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '009acff82cfe49b5b1f625cd22ec15a9'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'sent_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00b6e026c1cf4e73b1b6523130f77f9b'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capability'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '00f25f402d804c1bb253d503e6910a6e'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'log'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0154f678f3b846a7aca204ed6422338d'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'value_source'
                            value: 'calculated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '01d151c9b531405bb1779416ce3239f9'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '021acb59890d45f0b25e1c68275987bb'
                        key: {
                            sys_security_acl: '3ad6932c6ad2476f9070bdfa1282b78b'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '02280cfd515e4cf9877b8b25053558db'
                        key: {
                            document_key: '0e3af6da442d45bca9c4717a6d2eb599'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0242ce0e9f1e4ea9857afc13e614b697'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0249ca9a84e24d4992234a0267b12643'
                        key: {
                            sys_security_acl: 'f590dd1b5b2c4bc5992a70300a401246'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0263cbecec47436986a7a14afaf27ceb'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0263e2d055494828a2724b6fca1bde98'
                        key: {
                            id: '1dfab9ffd0d5417985130e9604ea124d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '02c626988edf4ea3a585218fb6feacba'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03209523abf64401b0a719fb2bb8ada3'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '032b4c510fd74b01b1a59a2af5c1a556'
                        key: {
                            name: 'x_enno_pivot_result'
                            caption: 'Result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '03779cde4e764ef6a1d22cb21bd1199d'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0385f38fcc724ef8b9dc2520f2f36fa8'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03b1545b44d14efa93a011f89c7c2b6d'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '03b99126e3f44403b0df3efc08938050'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            value: 'queued'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '03d292740a644cdaaf89676a3fae4d3b'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '03f1f5838b9a4b06a470d9de9f3a8a33'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '042bc8e98d6541d0bed79be235b28d8d'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline_change_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '044767136a624a4f9866886e78310b95'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04910f419beb44d6936b76d6d8312963'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '04a41dbf2e134ee99cc550da754a4294'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'shown'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04c6adc0e59d4a9ba144c3a0b0040dac'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'entitled_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '04d1933d93cf4037ac3eae32f9b93aa0'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04e797c985df43c185df10535cabfd2c'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05048dfd871a49328a68292cb933a0a5'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0537e639898a4cc181160d1c29d371aa'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value_source'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '053e6a95844849fe9309eaf2ea7b8d9b'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'licensed'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '059337bdf7454366bff83a69d2fab5b4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05b28365b32346a3a4b968c1f0ff3916'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'sequence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '05be8dfac12a4671b395f484011b9bf6'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_ms'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0629d735840c4ea18de534d14c4cd381'
                        key: {
                            document_key: '4934c09cdd60448f9bd4b49708fbd99f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '06d423b395f943d59e49b0b4c930b8a6'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '06f8663a79fd496db6245726f2e183de'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'source'
                            value: 'rules'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '082071f9830b4319a41b61144f5d7c01'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0882460248cc4ee0b2d0f4c808f980e5'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08a4716a103d40f2a0256af3a3594f90'
                        key: {
                            sys_ui_section: {
                                id: '55b2aabbc83949e4ae53da46831d770d'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_result'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '08ad2809fe454e82bc3fc606394f2316'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'current_value'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '08f59b4f77cf46be9e1723e6a3a03920'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '345699c31df4407090de89fab8854144'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0902136a4a89440294bb50cdb0c0f59c'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '096e9e93f9f547d8880f54314de7c3cc'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'activity_log'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0a14bc2cfbc1475c84c3db9e83df87ef'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0a6c15dd86154f0d9c696dccb1807818'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            value: 'access'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0a6f91df74b7416b9539001b4e85e1db'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0a76b4db9eff42dd818c17ca08e52bee'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0aca4fc8244547a29f05ea98aa156311'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ae78ba00900471083c7c7296ae693ec'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0af59d58cc54445f932481673aba9cbc'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0b0110a0f21e497f8f7cd7a857896adf'
                        key: {
                            id: '40ff73487fe641b6b3766f095f19c5cc'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b22a7557a244959af261adf903bdc21'
                        key: {
                            document_key: 'c568d40524bf4b92921b89bd587b6c37'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b24f0b3a0e64749a9b6cde5826dc24f'
                        key: {
                            document_key: 'f578325ab57e436985380f67321f3b4a'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b82aabd3d1843118210592bc8be6106'
                        key: {
                            document_key: '022cc2f260314ef8afb860882b2b4272'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0b96cd211c1443e9b27e5de9fcd1af09'
                        key: {
                            document_key: '0c45101e81da49a88d8bf2a952109333'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c0e860e75a345dc9e635b7590b28896'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c49c5bbd1ee4b4fb7c181dc9427245b'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0ce956fb9bd749569867f0f4e665e8e5'
                        key: {
                            sys_ui_section: {
                                id: '9893ab8b4c0f4065a1dc669ab2610139'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'KPI filter and baseline change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline_change_reason'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0d28ddabac0e484faf138488baf9a2c0'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'expected_benefit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0d3165d041564980aea4745e929250e9'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source_id'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '0d8334e93d19412983871dd305e346de'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0d8e5c220d2d44a8b84e762debe358f8'
                        key: {
                            id: '16276da57dc0435f81c088ed3853d81d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0da08aebc5a24eaa9e8a41bdff0b2644'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0df1d53aa57c4855bd2068eef935f63b'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0e02ed9558ab43d28d6625f0bae596cf'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                            value: 'on_target'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0e36a2bf721b42358f25040e71e8637e'
                        key: {
                            document_key: 'eef241344c164c789fa7fbf8753c0b3e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0ed6682046ed4864b9b84b882221266e'
                        key: {
                            document_key: 'e63f58f9cebd46a9b9d7782e5cb33f2a'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0edfecf0450949cc881bdda2efcebc2d'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_filter'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ee1c93f4a6f4d96a6e9549f0dfe0415'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'important_objective'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0eec949402784fc9bc004833d8df6110'
                        key: {
                            sys_security_acl: '17d7ca6f34684a07ad119c448f575f87'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0f04b73f3c6a450287d1976d13336f6d'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f074ae56fb6402fb4559077f8da6997'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'over_allocated'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0f25fcf80838467cb5952aeb8071b923'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0f84d9d7fcf94e33a228d46d6634594a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_aggregate'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0f9fa897b41b49d6a71d7bea459f9178'
                        key: {
                            document_key: '1e9e7d8b93f1487289a066aa9ab42aa3'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0fb4485d7df54ad1b90798a18fe03144'
                        key: {
                            sys_security_acl: '1c018448f79d41b68e7550605d99f7bf'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '0fbde4c4bdbc4a39a89e4fca065c1b46'
                        key: {
                            id: '37890fb9faad49499ae85bcf50705b4b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0fdc5462cda34728953c9d46fa0ca79d'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'phase'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '103e3bc9356d48809d25ef82fa30be48'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '108c396798444317a10142ce0bad3d05'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'current_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1099083467b14dd28ac09baa0cea47e7'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10a66549e02047b591a2b4c29a675491'
                        key: {
                            document_key: 'b0c080d04e6e42f0a8a196631444f310'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '10b0a9126bea4584b2ff6a3dcca5d03d'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            caption: 'Work notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '10c18001e6f748a38f18e7f97c9c14a4'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '10cdba73e10f4fa4b26b457bb6c41a16'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '10ce561458974911916dfe7efb5a3036'
                        key: {
                            sys_security_acl: 'dab42fddd09945d9a3df99fac83d0e53'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '10da67ca15eb4eaebe573414ed026fe7'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'installed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '10ea4ccf16a849aabab1ffa913fa0790'
                        key: {
                            sys_ui_form: {
                                id: 'a1e0af27431548b3a2014c67d60dd471'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '10edd8a9ab5d46168b7e3a79cbe86341'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '110359a6a38f4727911812b7e18fcbe1'
                        key: {
                            sys_ui_form: {
                                id: '846a959731af48888ad7ecaee2c78c36'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11331c1b050e49aab4f6399493e9820b'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '113a9a7e520545c0829e7ceb3cdda307'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                            value: 'improved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '114a86b78aa844daa8b7289c618df0c8'
                        key: {
                            id: 'a3d714cc26e8497bba59a4f4fe91dab5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '11770ecb00174bcf9064265739f7941f'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '11f20976fd18400281bdefb338ff9eac'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '11f46f5bbd97437abaa62d45c7b9b6cd'
                        key: {
                            sys_security_acl: '10103b60366840a68b0e0da6f583b88f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1232d6bfdd924c8c940078591f6403ac'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'itom'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '124cb0dc70c842b4bd46340466e58a55'
                        key: {
                            document_key: '578b9e12621d4076aff9bafb213d7720'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '12815f5d806e4cb182ea39e1ea5473fa'
                        key: {
                            document_key: '291660c956b546f29a03d3a99dea203f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '129d653c4fac45308f631eea657f5a8d'
                        key: {
                            id: '686ee3f1c0b644638f56ffa0a0d80e76'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '12c96bb0e2a54a219d3ea0bbb40d1c29'
                        key: {
                            document_key: '46ef5739087841a1983a5f714eb1a687'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '12ec19d33a24420cbe648dee2f06b61f'
                        deleted: false
                        key: {
                            id: 'ad9c6e81cf2f43f7a0a98157bd56d798'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1332e9aced2440ed88095b8409ab9465'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'measurement_type'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1358f9be0a284a37aa2e8146153c4d78'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1365ff1e5ff24d53b76a6a80ae49edc8'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'measure_table'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '13934ca351c8444ebfc3bd68bea0c353'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '13ab72b947634fba827605dab3ab689e'
                        key: {
                            sys_security_acl: '73da4f7aff874f27af2a37d5d9c78355'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '13f4bdd658a844e79d8d3adde2d3b68c'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '142c373bed31466e82ea93bcf828ced3'
                        key: {
                            sys_security_acl: '39621f99ab0641759dfd7a02c481b2ee'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '144bba769f5441efb29b03e0dfbae8c8'
                        key: {
                            sys_ui_form: {
                                id: '61378ed7b388487ea9944946f4304792'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '148c61d32d4b48448d0ddc406d460f28'
                        key: {
                            document_key: 'e272648d95de435895468bb4c628c0af'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '14adb78857be4655936bd7f5d73d3695'
                        key: {
                            document_key: 'f06c3bc565ec4e6e82b2c4cba4de290b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '14f7e5b3bf2c40ceb16fde2e70f75496'
                        key: {
                            sys_security_acl: 'c40a3a58197542e180bb50e8f0a13b7e'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '15181653076241ac8dd1326cd29f07db'
                        key: {
                            document_key: 'f578325ab57e436985380f67321f3b4a'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '155d4faee6e04356abc9e0053ce8d9c4'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '15732f3af07e4bcdbd53a8715f65b4d2'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'csm'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '15803191fc5144c6bbccced5c48193d8'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15936a8c48584e28b98b811f79c02e6e'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '15cddd3c12f746b2be659bd63eab0a59'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'not_found'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '15dc16aa616d4f2fa9f7bd41b050f23e'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '166394e17603447799997671c7501966'
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_threshold_seconds'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16a39b49756d47098724d172771b9e06'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'secops'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16cc4ec1019c41de8f900fa1d4713475'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16edf4cd43544c2e98b5b82f5de0e7d4'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value_source'
                            position: '2'
                        }
                    },
                    {
                        table: 'm2m_sp_widget_dependency'
                        id: '16fad516c4b94537947db503750aa20f'
                        deleted: true
                        key: {
                            sp_widget: 'ac2a1900921f428095c7612d05d17f9e'
                            sp_dependency: 'daa1773daabd4aa4a8b946497aa4e1ae'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '16fdac0760e04bf48148b4382d311135'
                        key: {
                            document_key: 'c5a209b603754636b967bf54573ddc56'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '171a1ea426754a779a6e0c49d1b0ee0c'
                        key: {
                            document_key: '340d4a9758f84c8ba5024d02333da41b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '17403bfd2521461c9d9083e0cde52ce9'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                            value: 'resolved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1755ccc783cb4f98a218b22bda5491a2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'value_source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1756c4bd85004402b62a741da4a24306'
                        key: {
                            document_key: 'e18548362e2f4017843c2ca74bdd2219'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '177cb23f2d714b9b95d3aac41cf8efcb'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '1789bf1eacd04474b836a119f45157e3'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: 'bf0497efaebf4eab94d96123a742880e'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '17e353b453184c28b02c9b67ed555362'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '869033f254fa45faba84a47bf84df9eb'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '17e4665cc186465982a0d1f81a536fe9'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17e4982bd66340f5a21f70100b39d35a'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'manual_value_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '17fb58af30694396996fde4456dd4a78'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '180c5f1fdeed4f87a44dd727046c1ed4'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'last_discovered'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '189c20927757451aa878890b9a433060'
                        key: {
                            sys_security_acl: 'ac55b66b4aad44d0a05bf74cbbf147f8'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '18bd1bfba0f14056a14beb8fb7c66cf4'
                        key: {
                            id: 'c0d449bfeb134e41a4ca701d920609b4'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '18ea4fda31504e9a9fd099f2cc0b255a'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'plan'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1933064cdf90482eb7a0e7aa60812c9d'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1935a6b8c28e4ed58b48c3fa99ac9eaf'
                        key: {
                            sys_security_acl: 'c75cf76346f140af8208fe7307c3a043'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '194b6df5d8bb451e8038079bf43d1301'
                        key: {
                            document_key: '2786a7806a454a0aa65f777090f0aa16'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1959243acb55406680bf7735e0fe0e43'
                        key: {
                            id: 'ab1a1a28a9d9411487fd9c4c25990415'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '199515f9dc9b4891959c096ef4e661f6'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_status'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '19a8d6dd8efe408ebc4f33333de076ea'
                        key: {
                            document_key: '77bf2da85649497fb1975cea45f1b37b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '19eb16288185424fac86625f50150294'
                        key: {
                            id: 'f4f3b4f73c124048b3df1719a7d9ee24'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1a30efdb239149d28d3a7ccd10ea504a'
                        key: {
                            document_key: 'a29cfd922fe34848a17ae8868e648721'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1a5bd93522e64522913435dd00594c05'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1aa6e035766047578d30925d82b950fe'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1ad8f7edf983412b8679068fe40591d6'
                        key: {
                            category: 'x_enno_pivot_assessment'
                            prefix: 'PVA'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1ae6776fa1a04a41a88cce9276256b60'
                        key: {
                            sys_security_acl: 'f7e586e453f24710bb2c6efcec936c86'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1aeb6dfa3e314e2d8eaea35ef4404539'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1af36bee75ee4286bbff5ba2b4728cbc'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1afed2bc37314ce9b2a67ed4326473d9'
                        key: {
                            id: 'b1369cb979dc46b38cd9beca4b6f2899'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1b0715cb36d648c5abfd637e2aa12015'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1b2648e9fc1c466499ae24ad4ec00986'
                        key: {
                            document_key: '1dfab9ffd0d5417985130e9604ea124d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1b6497c62ab141ebbad6b79ba4193da2'
                        key: {
                            id: '3d759b3b491a432396a1f4ec88b2d10b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1b89ecdfbd864ed29d509f5f6092db84'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1baafc0b75d14ba9a1fba8b3da107a69'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1bafa237bb0c4d1e89acce482d31fecf'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1bd4bd7e97984d91a70b8d4dd23d5877'
                        key: {
                            sys_ui_section: {
                                id: '6dda74fc4717499b88f076ddcda510ed'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expected_result'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1bd9e4c0c98a4f70b301f993b5cb09a9'
                        key: {
                            id: 'a43775aabf674351aebf5deb8e0157b5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1c0c6726de3241bab1c7f104c2624786'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1c229ec0c4f34da2aaee64fcf15a2c69'
                        key: {
                            sys_security_acl: 'dd4a9327ec01446da972ab13ea9d8c66'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c2cb35903d24c4db59b93deb7719700'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1c42af10f6d14980b3e7ffb36692015f'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measurement_status'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1c5676d4c7d1448abad89f66c51f9e15'
                        key: {
                            sys_ui_form: {
                                id: '846a959731af48888ad7ecaee2c78c36'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '760c4e015ceb45999b4ea4b5f246effb'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c61590f79f045e6bb7abb54bd007b7d'
                        key: {
                            document_key: '2c5bc2b7f93348fdb1d7f07dc1eeb85e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1c73e6e6f57a41099bb96d955c93cc4d'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1c8df78d675842fe93312a43dda2dd63'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'actual_value'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1ccac237121144318c811fb773fbfb99'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1ccfac45836d4e0eafab2560c06f09e4'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1cd3731255b1431b91bb02d912296db8'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1ce9f5d826f4446b9f564c75fac672bc'
                        key: {
                            document_key: '0d1ec79a7d73411aa408c1910b437bd1'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cf6130e967348d7ae5e6127bd98f65d'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'actual'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d06ec9be0c246a49ef1c31b34811895'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            value: 'panel'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1d0ad2b71a6a4a8db1ea8da6aa64beab'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                            value: 'below_target'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d346662b69c4913b698c55ef2920faa'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline_date'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d3840add2da4634a95dec8d450d2ca5'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1d3c241511a5456096ed10bacfb8b81c'
                        key: {
                            sys_ui_form: {
                                id: '932fd5545ee34303a4e104b524e39ba2'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1d6d199c1ed14cc080d58a1cd4987b0b'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1d88cc6aa51e4bf9b944314e0e7d21e4'
                        key: {
                            sys_security_acl: 'de0011943c6f4ed1b844bd993ec57f18'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1da3601dd93340b5ba79124b8e083333'
                        key: {
                            sys_security_acl: '457c93877e14474ebd34de5374d045ed'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1e53315bab754019b33dc272149a0956'
                        key: {
                            sys_security_acl: '75cb3cad33bb4d10a06009a66ede88c7'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1e9a6fdbe68c433887e4d267b2d6b431'
                        key: {
                            id: '243ac562f69447a28820849cbc09194a'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1eac493824014964a627391371107d74'
                        deleted: false
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'measurement_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1ed7f02abada46e69a7fd3fd56d66e7b'
                        key: {
                            document_key: '3f80885f986f49a5b635155d3ade9faf'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1edeffc884314765a4b1ec5749fe2c01'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'target'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1ef74cf276ea4e3db9bcfe1711c2b13a'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1ef79538ed01487387c286cdec5b9b25'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1f0e288129db4f4e9234fec6d82f9dc4'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1f4c6a51d5f14b44ac5a6851054a03df'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1fe5be643092429a8a68ac286a88e4f7'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1feafa0081d442dd9ae597187f205294'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1fffc1e123444b9cb41af431eb02790c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2037b4b73eba41b9b377139815865086'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '20678f24b2ec43c98f9e4c44df3fbb10'
                        key: {
                            sys_ui_section: {
                                id: '10b0a9126bea4584b2ff6a3dcca5d03d'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Work notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '206bcb90f25a4ce48aa76506a1e7add2'
                        key: {
                            sys_security_acl: '80e181c6cae340728bab7951a2fa1835'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '207bc58353484c51a9eda149f3f912c2'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '208f7b4774244d50a756931150e42e3a'
                        key: {
                            sys_ui_form: {
                                id: '32d9016fff064a15a90e57cf1fd52cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21113cdce9ff4788872a719ec58e2611'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2115060408fd475c8e8ecc17d5b51819'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '212f01a19b1243a89594b7b48805b483'
                        key: {
                            document_key: '4934c09cdd60448f9bd4b49708fbd99f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '216164578dd74312b9e13960001f3ac1'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21805e20db984469b6556754d053a4c8'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'low_volume_expected'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '21a3b205542a49c0a50a33531d481bc4'
                        key: {
                            document_key: '0d1ec79a7d73411aa408c1910b437bd1'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21a8edc04eda42b885c792b7a29af6c8'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_table'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '21cea725d3e544689ef36cd13117a3e3'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weight'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '21d2eb3d64b84f01856e7c68cd0c0e1f'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: 'b04348d33ad74854a72d6b0803d3d29f'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '21e4c2deb39e4ab2a803990d6a35f1a9'
                        key: {
                            name: 'x_enno_pivot_assessment'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '221a17d2c4064af493157d9e3a15ee5c'
                        key: {
                            sys_security_acl: '79bb2eea4792453cbea0426ca176ce4d'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '222504d9f38d41eba266fc8cf116cdda'
                        key: {
                            sys_security_acl: '2eda6f44eb774a979ea80b253d1e95a4'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '222fb241aea24d6cbe71e2081cff752d'
                        key: {
                            sys_security_acl: '4fa195125cbf400d9cb9ee86ec24de6b'
                            sys_user_role: {
                                id: '522249df388c4eed9cd2569ff4faf273'
                                key: {
                                    name: 'x_enno_pivot.business_owner'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2274f17c3c084504a61b0118e33d4286'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '22804bde0cd84d3f9e47734635dd7ebb'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '228ae58b5dff4360b919065442844fb0'
                        key: {
                            sys_ui_section: {
                                id: '6dda74fc4717499b88f076ddcda510ed'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_result'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '22a488c033de4472ab5aea0fb5106d70'
                        key: {
                            sys_security_acl: '7c5687f89e074649aceb09bd60b8dbdc'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22a811947082438f8792eb269a230995'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'slow_count'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22beaf595e9d4e69976ac8a625739291'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'entitled_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22dbd6e1dfc348e88335ccaf68cd7b60'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '2332a944d47b4aad89ef2537eaadadfe'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2342c66c650b41eda6d6ffa5f113ef88'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'opportunity'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '236eb1c64b0e4c5bb0dd0d85f84f8477'
                        key: {
                            document_key: '0bdd02e8ffca41a4aaadd00988014fd5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2370e6e257ed4fb1a5b4381e76c43dc4'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '237d72e4d5164d4e8400cb54990d975e'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2386178426974a868b7b684d8ea7efd9'
                        key: {
                            sys_ui_form: {
                                id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'cb50c08c10e74c0490783a8aa93c32e8'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Objective'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '238a5704c1124c3fa84246c60d5442cc'
                        key: {
                            list_id: {
                                id: '0d8334e93d19412983871dd305e346de'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '240e4a743fe84da5b0bf61860a76bee3'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'tester'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '24881bdfb63e478ea9c4a1041eedfd99'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'actual'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24ac333ddcc846ffa6963fff2b460220'
                        key: {
                            sys_security_acl: 'd0c8277f279f41839553f201d1e8a5b3'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '24af3ad261cb4acdb80fc10d68d6c7b2'
                        key: {
                            document_key: 'e3a5e7fdb7a649fb9d213b3226717499'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '24c2c73a9fd44b5399fa4a8a1521563a'
                        key: {
                            sys_security_acl: 'cea297bf6d794f37806ea9da0ca056f6'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '251e6f343b6d41bd89e78d3d7ce38402'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '913432b359664fa5ac8bf13df654ef06'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2520b3b6c2ea45e29796616078a8be87'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '25801180e0a04db1ab723e0d48d26d94'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25ab539350b94d008c8a440316519c59'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_field'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '262be20736b6487db62cdcd469eb7534'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '263fece2772a427fa898cff518ece3ef'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '26727c51e04b4ceaae5a4429da86deb6'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '268ce005ed3949ea841033d33a8af6b7'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'table_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '26bc20d566a14a5788cf50acab8ba87b'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '26ce07a7bdc043eeb0999ac5a54decc9'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'priority_reason'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '26f54a5e60fb4749b5b7abd5d7d3699a'
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_status'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '271f5a960104432e849979fb38a61c2b'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'edited'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2799883efcbe46918954d6277d0610d8'
                        key: {
                            sys_security_acl: '40ac70a690de4c9b81392cd34dc49219'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '27b3b641d0884a5183b4f7b65a2364c7'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                            value: 'avg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '27bc242684fc46f5aae16cfecc29775d'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27d62737a62a440bab28144eb2b67d66'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_field'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '281c5ded424d449bb0ee7d1f5e81546b'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'expected_result'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2822c72265e2485498bb6ce54cefc116'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '282b006d39ba4becaba774fb2186eae9'
                        key: {
                            document_key: '6a12d36bde834973ae27c79d4766226b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '287669a7eb674168844d92819a33f59b'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'actual_value'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2891ca9a816949edabd2ce33b1774f61'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28d153957f8942feb65266bf5c38df71'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '28d45a2255ce4a7299d9d2c0dde6ba0e'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28f1edec28fc4f01a65aed73f4c0f68e'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'slow_count'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '291de44395254d74b387a436fe079023'
                        key: {
                            id: 'a29cfd922fe34848a17ae8868e648721'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '292c3a9d5b0649cdb07b8a87a904cfa5'
                        key: {
                            test_suite: 'c94c4fd9003348b895660a39b49317d1'
                            test: '09be684ea51f470aa04c589f6abf7abd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '292f1296095240789f4b8f305c5398fe'
                        key: {
                            sys_security_acl: '245ce6b5eea24b2396833395f580f42d'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '294050a004044520928369770d4e61c8'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2956f8527c144bd591ff2c02115dc82a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '295e2d3db62a46a0ba104345faa2bfa9'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2975b33753dc4595ac71aeb46c250f62'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '298e4ceae669487389badc029febe52d'
                        key: {
                            document_key: '958a6a02b8504db681a2a6fb5c0cfe26'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '29c0a993824c420d8c88d242d43db93f'
                        key: {
                            document_key: '04ab25f389cc4a48b21dfaef683027e1'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a25becea7e541e2b3ed139f64e1f540'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '2a5f0508e25d4e9f9ffda52f887f225f'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '7ab91faf77c64097ab852b0c7e7cd42c'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '2a6e915a3f9844fca0530f019e5ad6fe'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '5c57002ec2dc4aaab25946c6b850ebae'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a8285c7169347dda2816e317968a150'
                        key: {
                            sys_security_acl: '0e86f0b98024403cbe75bb2f146741d6'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a832b2a2dff441cb8aed92dcd41338b'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a88e1aabdd54940b91f63c0c1aee633'
                        key: {
                            document_key: '311d028c547743439115671f30ef2906'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2ad69ca42dbe49cf882b0decf0840cba'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b15d7c6acf4487891af08a3d8fea175'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b258ec1ba5240d8af5ff50596405848'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b414d90d32d40448d8073462c742524'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b6c70e5710749bd80117687fb240885'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'measurement_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b6e2649f97c49a78cefd905a63f6e36'
                        key: {
                            sys_security_acl: '1ce896f1970842de9147724f87859dce'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2b95736f76d1477abe1f4341f027d5e0'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2b9a26495eaf4379a3b57c6efa41d382'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2beb9db0e1744ec98637d5b0a027bf0a'
                        key: {
                            sys_security_acl: '92327c6d608b4fcfb629f649b044126c'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2c0bc07affc54b4085a482be78670566'
                        key: {
                            document_key: '0c45101e81da49a88d8bf2a952109333'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2c26c94d923b47979acb9f19c3332a40'
                        key: {
                            document_key: '686ee3f1c0b644638f56ffa0a0d80e76'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2c29563de4e44ab7b9bf5f3017109c37'
                        key: {
                            document_key: '623b0746fe59423c97438194ebfca793'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c3a85ac5ab241429b72d6796cdcf091'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2c616aed332245f8b9777bffdf90dcec'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2c7e569a668d42c783307d9e5506ec0f'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2caec63cf1ba464b9a864238d168b998'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d332499a83b4f198e2609dbe4e5d177'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'effort'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2d46e2aa78ef4939a8ebdde119e2aae4'
                        key: {
                            document_key: '24a37a37011a44168ffe4cdeea7aaf16'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2d5f4dc43f5147cca90648dbf82e9458'
                        key: {
                            list_id: {
                                id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2d66ee7c2b51414fbe8d4c623e5d195d'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2d7b865a062a40128bfb0c13710ffe60'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2d7cb7899d2c4fdb81ba7f0f3d9c57ad'
                        key: {
                            document_key: 'b293259779e14f969b2b6d2bcd698da6'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2dde4d5fe43144598a07154ac39df46a'
                        key: {
                            sys_security_acl: '47abc4826488489ab0721945c68e50d5'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2df4f6cd13e64e9c94ea7e742e203412'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                            value: 'quarterly'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e0bcdd7f8fc4daabca6f26166504d5a'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'capability'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2e1b8b8a27fa419d8c3a598409ee687c'
                        key: {
                            sys_security_acl: 'b82216fbdaef49ddaa92376a7fd661ad'
                            sys_user_role: {
                                id: '522249df388c4eed9cd2569ff4faf273'
                                key: {
                                    name: 'x_enno_pivot.business_owner'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e1ef0bfb56c46248f8d4a3c4ddea82e'
                        key: {
                            document_key: '4184f0a8c2d84d2f8e9b8d9e595320d1'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2e32d181ab3948cfa671fefe4c293301'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                            value: 'measured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e397033faff48dc82fdec2cadc65cf2'
                        key: {
                            document_key: '77c02654e664449ca166b31306f38509'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e514b6c5f144a1fbbbace7c70b96e63'
                        key: {
                            document_key: 'c7b09df82ed24d08862df0ca230f25a7'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2e585e4a23544d1b87adc376438347a2'
                        key: {
                            document_key: '46ef5739087841a1983a5f714eb1a687'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e64c572f1ab4095a4c3200b8e72e5ca'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'opportunity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e844e5432a54334ad2417eaa194a51c'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ea4ba111a89400abea29fae8764931c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ecff1d53f0440fd8d630b781c5746d0'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2ef2d38d4b734e3f91cf53d9c71db4a5'
                        key: {
                            sys_security_acl: 'fc9e110aa77f4a089373f97b0dedb02f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f1ce2620ae0414088523a18fd4f1525'
                        key: {
                            document_key: '00fea9c324fa4a3a971941a9cfe80fb0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f383a7c8a484e7984bdf3daa0306fa6'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2f545147783e48bc8ce7d120328df021'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2f8d0b9e81a145debf28b96dd0274ec2'
                        key: {
                            sys_security_acl: '6dfba8a3bf13417097a92d3972006121'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2fa73cce062748a28386be26aee7f199'
                        key: {
                            sys_ui_form: {
                                id: '707ed21668b7432da3a45870894d977e'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6dda74fc4717499b88f076ddcda510ed'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2faac2a010dc4ee2bf57b5b22e29f3d4'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_discovered'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '2ff42452d86b4c69b17446333baa93ca'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '66e649f1765e48039580675ae1e776e6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2ff77596609e4ef6af2268b679087200'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '301e880fd4a64ca8b5347d4f6702f9f8'
                        key: {
                            document_key: '4ba4788191594989b75fc739ef27be0a'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '302ad8147063417bbe4dfc78cc977711'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'result'
                            value: 'fail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30385afce2f646848c186d6806a2e440'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            value: 'documentation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3074e29f1366452ba6ca2ed64524798f'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3099560d300f4cb8b35736eff40686d5'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '30faf825744b405eb461fc45150f0f95'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31256594a815412686e3606e88d63ce1'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'linked_app'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3129ea6c45414e058e5dbe936940d8f6'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '312debbac43245399e87090c9dcec6ea'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '313ab174985c40d392512b491489715d'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32367984df4f4dd4b4905cc1d9f2f346'
                        deleted: false
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '3242ebf2527743f295c13cd6ef139809'
                        key: {
                            test_suite: 'f57f431d57c142d1a84af623b24d6ae3'
                            test: 'e88e5ae815c54852b93917b632da6147'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '326fd2ba29974ea4909afa3844eb8e69'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3276e4c4575e4d52ac150e0e9f3cf497'
                        key: {
                            sys_ui_form: {
                                id: '9afd6306e4d14507ad0d6de79ab41511'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '32bbc320c9944d83874cf40823b4e8cc'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32c16383862c47d6a135da3c3a603f0d'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32c699eec9e34a27a76e40b3af4f6507'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32d14c90938e4d9aafd2595f44cf3027'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'value_source'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '32d9016fff064a15a90e57cf1fd52cc5'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32dc013b4055460185138d8895997b12'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_id'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3323ad2fbe764ccb9dd9db5e4427a5ee'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '336c9a27d9be498cb703a246bffdad73'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'current_value'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '33704084b14545b8b0e676fa6dc21eb6'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33bfe9972a7f4d0ea5d9e8e4cc1a838e'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'sequence'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '33c5daaba60a46cd948e13ad63fc428c'
                        key: {
                            id: '77bf2da85649497fb1975cea45f1b37b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '33f5772087784a55b58a8542f19c452d'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '341ebd780dff4c1598ccf83b1c75217c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'license'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '343d8452cd4a4a50b87e975ecb93710a'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '344e6e2ecd3043298655a8e4630bf584'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '348427a6c3f04dddafcd2e4f41470d21'
                        key: {
                            document_key: 'b1369cb979dc46b38cd9beca4b6f2899'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3491f7e3b28945b7b43899ad74f4e0d3'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '34a2a7fb7b39409ea9c917737c473a7a'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '34b5a563164b4216a8b0e6b40f4ad73f'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34e9185477264a7994ffb40bee8e4c27'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'measure_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '34ec374f64b0477993e53511cc0515b9'
                        key: {
                            document_key: '37890fb9faad49499ae85bcf50705b4b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '35133f4ad90549229980855adfff4d3f'
                        key: {
                            ui_policy: {
                                id: 'becea799583a4850b6228de6f0bc7063'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Calculated KPI: table required, manual value hidden'
                                }
                            }
                            field: 'manual_value_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '35388bd993c7460c8ac39dc233b6ee84'
                        key: {
                            document_key: 'c61ef18f8f5441e386741b8f72672010'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '358c03eb43674d4dbccfb08332b46a51'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '359e9a85c8eb405d831ad154fc30d710'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '35f40ecfe9a0410bb7efffe44fb25cc5'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            caption: 'Log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '361a6114b9fd43a28248b6abb9a04e19'
                        key: {
                            sys_security_acl: '87ee8bb9e1a64b808ceaebbe015bf72f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3620fa1fde7e4c6f8badc5f52acdd160'
                        key: {
                            document_key: 'bd32c0e0bcbe4c5fb605652c2aa83fb5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '362a041bc3d042458a58a44bcf62d646'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36645398d270457cb954e24505e51ad4'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3671bbfd755d4d3698b8fe5075696ef9'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36aa6c0045c94a4b927b9dccc16e2d10'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36acf5d7334f42d8abec2aa0c1f2c9be'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '36b3ceea10a74458a68df751951e2042'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '36b748d39a714a7fb7a461a023a24849'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '36f8beb1191243078796600f19a5f03d'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '36fc6c3ca41d4b04aec28863e16af970'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '37260a55220c418398cc5235ec275101'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3736d577fd2f47cf9c7cad7af091b57d'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'measure_filter'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '37da677c3ee145daa2f0cc9ae5308316'
                        key: {
                            id: '0e5a67f26a4a48c4b3b006ba114cf292'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '380d6214e40c45399d328d9fae80ae59'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '38146be5953e439e92ff0d7e492dd4e7'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'activity_log'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '38a5d26f00444488bb0de8338e38be30'
                        key: {
                            sys_ui_section: {
                                id: '10b0a9126bea4584b2ff6a3dcca5d03d'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Work notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '38fb9042be5946febdc55fca348c6969'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'slow_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3901901d36b74d0884c77422db7475c2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'owner'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '39092c5df0a043f18388b10a410280ed'
                        key: {
                            id: '4a6fd9efc05144438e3dd0c77f8081a0'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '394718f8416040bfbe8b057cb0234885'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'capability'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3956953025ad4daeaf8697165b4ec1f2'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3981d4c4f7a8458ba6dcfd1c25273937'
                        key: {
                            document_key: 'a3d714cc26e8497bba59a4f4fe91dab5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '398684777e9c48dfb3d28a38fc2e24b6'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'rejection_reason'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3997ad0569b64889a52e38ab87fe36aa'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '39a6bc714348455b8a79b751767f01a7'
                        key: {
                            sys_security_acl: '6d6b8bd7ca5d49a59ed6e64dbdd3a15f'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '39b5e776669e4a019aa6eaf596101b30'
                        key: {
                            id: 'cd4bc206c6bc4238843319ab18c909a5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '39c929677754480dbaad4ece9042ede4'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39f73a6628734cf5bd5909cdfab7efce'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'scored_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3a251478fb25483f932a426904f778f2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3a26e2cb68ad40d2aa5e4d2e981f1bb2'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'improvement_pct'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3a73d255a6264549930ed45a6cc0e4af'
                        key: {
                            sys_security_acl: '67c591f2d3ef4ad3aeb72d470a885cb4'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3abadaadc5f8471fb58e8c1812e07225'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '3ac050a65dd5494c88050730f8f43d2f'
                        key: {
                            test_suite: '25b154a1a32d4e9d89184b08dbd85301'
                            test: '0a9d2bb79cb34bf096da109fb7f8d493'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3ad48435468e47ac8e70517c5c18dcab'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3aea16b2e6ac4a988c23db48c0570eb6'
                        key: {
                            id: '349c4350ca5240ceb541d6be815a9fb8'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3af0792215cf4c989c816c6ac468f9ff'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'inactive_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b185aded77c4735be9085c6d3507f44'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b3a3c5ff2f941daac305ed97f0fe14e'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3b54a8094bb44692bdd95e0f116f4913'
                        key: {
                            sys_security_acl: '0a2080f1c987495faafd3b87a37bf6fd'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b76b765cf1f4b98898f39f49f4e7425'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_slow_capabilities'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b8795d8b21c4bd7b9f0d6181833fbdf'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'tested_at'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3baa4fb7dab34db8aacf0e8f654c4da3'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'baseline'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3bd4f2edbfca44048be29f1436d7a884'
                        key: {
                            sys_security_acl: 'bc956af67d2949e0a70e56cbacf79e9a'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3c157155bfec41d7a3340f8c731b3d51'
                        key: {
                            id: '70f532acab9e4593b78a4f29619d5326'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3c39cb2a0f804c6ca902dd1bbfbabc59'
                        key: {
                            name: 'x_enno_pivot_capability'
                            caption: 'Measurement filter'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c4b357738f54b5ca4d8ceee4a6f33f9'
                        key: {
                            sys_ui_section: {
                                id: '760c4e015ceb45999b4ea4b5f246effb'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3c8b8ecb943c42689a8273a1b9b54a88'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ca8b0e0cebd45319445504b3afba280'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3d10560202514229afd265272d5c2159'
                        key: {
                            sys_ui_section: {
                                id: '9893ab8b4c0f4065a1dc669ab2610139'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'KPI filter and baseline change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3d21cce526704f17968250b24e0f1755'
                        key: {
                            id: 'c568d40524bf4b92921b89bd587b6c37'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3d7dd5117b774c5992cd0a5e64e41231'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value_by'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3d8ea788929e4fef99ddd6c80a600d86'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            value: 'running'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d968ff269fc4b7786523bde97218fe4'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'seed_applied'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3dc6521be2cc4bc8b38add260df83007'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ddf6a6ad9df4e19bfa2e0ff1533ecee'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'low_adoption'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '3dee69c7114c4e3b928979197bde19f4'
                        key: {
                            category: 'x_enno_pivot_security_defect'
                            prefix: 'PSD'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3e0393e9ea55484ea44f3d5285ca413a'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'hrsd'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '3e09c191a2db4e799f8c5444694370b8'
                        key: {
                            id: '4184f0a8c2d84d2f8e9b8d9e595320d1'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e25c68d8f714987b13e0cb23700de20'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'weight'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e3c027fca074af2ae399d5dae09e205'
                        key: {
                            document_key: 'a4448bfce0994e99afc0c0b16678cd1f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3e57cc638a084269992b79752e06cabd'
                        key: {
                            list_id: {
                                id: '0d8334e93d19412983871dd305e346de'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sequence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3e86f8fcd7634fbc8eb4ef2195c4cfc6'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capability'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3ef5941bac5a46af96e1979c8a742a88'
                        key: {
                            document_key: '0276054b9d16424ea928b1929473d46d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3efd7b74d149489b95f239cf1dad5885'
                        key: {
                            document_key: 'c3caed3712b64ea29427d6f1c7e89127'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f2aa370403a44fbaaa9abccb2ace84b'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3f432e9199054e3785ace8da9a53908f'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fbead586dfe4bf9a16f8324dc6fa81d'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40003b0ba0da4c39abb45d4e56517de1'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '402100a882a04e249a8832115cd2e9a1'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4033b16fb3cc4d88aeb0915f42651d5b'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '404c9886e41742158a5a2e48c79ccdaa'
                        key: {
                            document_key: 'b2f8a0c8f2a74f878ee96a6cbcf2f8ea'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '409c836b1938418fbc84858cf4ce0533'
                        key: {
                            document_key: 'ab1a1a28a9d9411487fd9c4c25990415'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40a216f3632149a6b21704f20d0f8b89'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '410d506961a441ffb50c06c3eeac187d'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'over_allocated'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '41227183f07a4d839241570dc511d301'
                        key: {
                            sys_security_acl: 'c4423685a0794f63ac96953dd87bbab2'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '417a4ac05f3c4b3da428dfe78dd62e49'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                            value: 'later'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '41a5185af81c41378fd9d4059933c323'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41a7e5d24c144176a91db8958c3b0815'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41b9eb37dddc48d084bb0d895958ef85'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41d0e2529d06480b8e06b7e902ed38ef'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '41dfc08959aa48ee8958819673b57d49'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41f3ff9f02944c409ea0d0ba4f7e97f4'
                        key: {
                            document_key: '218651b34ed541c490a64e8f38b01d6c'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '41faaf80044b49c2b2fd827a9f0a4ec8'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'value_source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '421d4de3c0bc47e79a2579c7a022da7d'
                        key: {
                            document_key: '0e5a67f26a4a48c4b3b006ba114cf292'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '424ebfd941764e0ab182c9337a764afb'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '42641bb47ee6488b8623991600c6f579'
                        key: {
                            document_key: 'b293259779e14f969b2b6d2bcd698da6'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '426fa06115f842fe83178e4d061459d8'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '427ad4a503084c5492f886b4bcf19b12'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'kpi_table'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '42b91b73cb414ddab17fe0e953e149b6'
                        key: {
                            sys_security_acl: '3a796b2fe8cd4ce994250191a3f00c2c'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '42d72b0163e148b184ec1e381f1da2b0'
                        key: {
                            document_key: '2c5bc2b7f93348fdb1d7f07dc1eeb85e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '430d5322ca514831860c5fb9abbbcc57'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '437ee916e7dc4d04bc00f3de9c678db7'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '438f465844694698941488f844962c57'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43bee823b98d4faf98e925ee98476a4d'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value_date'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43c146af473a472fbe39aa0a0d656e0f'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                            value: 'sum'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43e4a046125a453da3a09b88d9cd487d'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '445654be9ea941b9b9068cdc1de1f5c2'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4472b236084547c38e31bf6dda7c1241'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '447d8da88b6449f2888eeb216b036de0'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '44a03eb8dda446f29475dcbb7810dc7e'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '44ad455fc66c45e3a0dbb7b03456640d'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                            value: 'monthly'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '44eb341b5de74e93a2acb37f7aa6a798'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45073417c4e54a169ebe749bb641498a'
                        key: {
                            document_key: '00fea9c324fa4a3a971941a9cfe80fb0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4518b6b4ef024122a5b1b625fb8ef705'
                        key: {
                            document_key: '40ff73487fe641b6b3766f095f19c5cc'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '454f5c995b734e8bbc1e2e267f0a73b7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measurement_status'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4550c72036e54a87b7e466bcf728de74'
                        key: {
                            document_key: 'a29cfd922fe34848a17ae8868e648721'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '45844dfb5f2b4824a6f9e6c19db40e06'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'adoption'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45a3ee02b38548da809e737ff2604f20'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '45a6b347c88d461bb14c03b4ebf5a14e'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '45d53590c3034c858ae82ee1c09366d2'
                        key: {
                            sys_ui_form: {
                                id: '32d9016fff064a15a90e57cf1fd52cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '10b0a9126bea4584b2ff6a3dcca5d03d'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Work notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '460c61d1f27d4ed59cdb9bb4257eb118'
                        key: {
                            ui_policy: {
                                id: 'becea799583a4850b6228de6f0bc7063'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Calculated KPI: table required, manual value hidden'
                                }
                            }
                            field: 'manual_value'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4615564ca34f41569006d9a03e8968b1'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'installed'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '466423b26be043e58b1f77bf51086802'
                        key: {
                            sys_ui_form: {
                                id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4667168eaeca473aab390e7496464ef3'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'business_impact'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '46678275426f4072bffcf0b67c787263'
                        key: {
                            name: 'x_enno_pivot_capability'
                            caption: 'Capability'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '469ed18e4859406481f8f11e3cebeed2'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '46b042868c214824ace9ae36d704574a'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4707e1a7ead84c96928519e1326c88f9'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '471a1494eea648f38a8d53e83c0220b1'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '471ea6420bd4425187126cce2f902254'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47328154a3a944af9a590e366b3c9635'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'filter_used'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4758e17e6a884fc19be1319f750c1ec1'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'actual'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4782797d3ae54ce5b91f2478435dd517'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '481b51fd2ee945a780f6c67c859f01bb'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'installed'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4849dd6059d04d14918fdbb8ecbb9099'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'kpi'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48728a188fa14ec2acb9ec987c3ef7b7'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '48c09ce1d85e423cb9c7891ad4873c0a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_value'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4917c2002f0e4e1f9183682ab9877eb4'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'skipped'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '492b442e3aeb48e494e6a2e531f45afb'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '496145ba68074a9e844d38dba6a7d3e9'
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_slow_capabilities'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '49644887f36147e186ad1fbc9375382e'
                        key: {
                            id: '2078959c055541358619e1d71719ebf0'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '49a53dffe82945e7bc3f3f26393e2840'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            caption: 'Description'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49b91dfe3ca743b58c613d988285ef41'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'period'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49e0b992f9dd4ce091c05361f7b3a50c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'measured_value'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a3f226b037e4d06bbf2001602741d11'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'baseline'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a52a2f3c9fd42c4b75746795e8b38d3'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a56622241c943dd93429098a4a7f7a9'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4a780a91f7a94dbba92fb194ddc115a4'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4aa7918f95224c06bc44ab691e7d0cf4'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4adc903a301b43c4aaccd5d8ddbe05f3'
                        key: {
                            sys_security_acl: 'd3e28829ee06403ea4e71b844c74cdde'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4b28e312bc0d4e26b5e38cfaa1ddae0a'
                        key: {
                            id: 'e63f58f9cebd46a9b9d7782e5cb33f2a'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4b33cb61d7d6405fbd77286a9fc2fde2'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '4b95afbf928f46e5b1b90f66da64c95d'
                        key: {
                            name: 'x_enno_pivot_workspace.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4bae068221c04c85b3157efb90da6ebc'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4bc09d85134644619320a32baa9aeb9f'
                        key: {
                            list_id: {
                                id: '0d8334e93d19412983871dd305e346de'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'opportunity'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4befdc431109456c91e5916370fc41d0'
                        key: {
                            sys_ui_form: {
                                id: '32d9016fff064a15a90e57cf1fd52cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4bf2f14e31354206b93125034e60c6e7'
                        key: {
                            id: '04ab25f389cc4a48b21dfaef683027e1'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4bf447beef204677befa1e91b1f2d5db'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4c07339655f3403c9abf0f290d89736e'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4c308aa0bfee47a78ee3859a1591135f'
                        key: {
                            document_key: 'c3caed3712b64ea29427d6f1c7e89127'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4c754fff40fc45eea945c25ed89d4b4f'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4c7cbd190fe14c71a3691ef41a3fffe1'
                        key: {
                            id: '88596253897241ce90eb78fa9a28354d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c9a9e0f0e2c423d96982e175a84d0f9'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4caf4364707e46e19bae260ea85a255d'
                        key: {
                            document_key: '178b8f5ab67f400dac50b8641468b8be'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '4cd9fcc79c2b468f99cf8ba842224594'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '12444cfbf2aa4a8791e19ab641bcef2e'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '4cea87aa48f84ce39a15f717f2866c5b'
                        key: {
                            ui_policy: {
                                id: 'c914ee7faff349f5980ce264585ac6c8'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Sum or average: the field to aggregate is required; hidden for count'
                                }
                            }
                            field: 'kpi_field'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4d3fc43710db4db89ecdf7830055e119'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'over_allocated'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4d51c41cffc344c0b3ad1df4571e42ac'
                        key: {
                            name: 'x_enno_pivot_support_request'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4da3796714784c5ca722f7dcde0a9f54'
                        key: {
                            id: '906fb6733a144ad5a1bb8b0891f3f8ea'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4dc9d43d02a24c6c9334a7142f226c76'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'role'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4de62058fb3642cf9a7cba659a9ceb3d'
                        key: {
                            document_key: 'ab9d12dab57b4b40b3d0f1a74aac6a95'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e18b3b9ec434e54878511a03abb3ded'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4e1d067b946747cfac0849b930555bb7'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e647380664140c4941cc73dcb0d8d6a'
                        key: {
                            sys_security_acl: '3ac3423752ee45998ebe9dac2a45d3d8'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4e67fb330e254a9bbd5ede3dff1758a2'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_slow_capabilities'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4ec59367f32d483e9add5dfdb511cae8'
                        key: {
                            document_key: 'ab1a1a28a9d9411487fd9c4c25990415'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4edc8386fb7e480ca79356eb4ceb5f47'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4ee09036e0234cdf9a6c418822355dbe'
                        key: {
                            document_key: '9518c34f3da24d2797e0d1bf7849521f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4eee3a133b6b4c1aa450246cd742ba7e'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ef0a06f604d4180a7a220ec5ae9222c'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ef6c3907a964aab9b010de62a3c5c51'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'value_source'
                            value: 'calculated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4f559cb51470424fba24f1cd2109c423'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '4f5922d171464905907826ee578f9088'
                        key: {
                            test_suite: '25b154a1a32d4e9d89184b08dbd85301'
                            test: 'e1f7fb3d61e34730b8747e62dc7a0445'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ffb1e2dc7b54e0e8cae86e75d5a9c3d'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measurement_type'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '501abd6f0f234c55a88eaea52554bf0f'
                        key: {
                            document_key: 'cee2616fda6f49c4ba8e4489e83ed3fb'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '5047d3889e744651ace21fc11ce1617c'
                        key: {
                            sys_ui_form: {
                                id: '32d9016fff064a15a90e57cf1fd52cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5049d2ffdf3441579a491c52e4c18c22'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'owner'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5075618c16ca4604a21ea7146121b5d6'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '50c5a328f4ac4e1997b262da892dbeea'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'actual_result'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '50e0b6531eed43618f046ad7c7b85259'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '50e120c8c8dd4ce4a8c1730cf9b1237f'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '50fd9161442a4a53bae26c1ee33631a7'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'utilization'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '516944be042e47a8aa4f4bf04ab506f6'
                        key: {
                            sys_security_acl: '1e5d41bb7ce241cfa2ab1117d11a2e1b'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '517ed89ea14b4d92ae241c268144f073'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '51b09f7530784c468c6e2deb4eef6205'
                        key: {
                            sys_security_acl: 'bdb2fa1ac78341f1b8931d25bfbc1dc0'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '51b162a6bffd4b6fae9056bcf1e85007'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '522249df388c4eed9cd2569ff4faf273'
                        key: {
                            name: 'x_enno_pivot.business_owner'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '523f5a62e7914292af98eb6481348a63'
                        key: {
                            id: 'x_enno_pivot_home'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '525816e6f81149acbcb179964f760d23'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '52696a400a80455a97a6fc1d07c828c9'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            caption: 'Priority'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '526b9b82d7944e509a0d65563e963f7c'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'target'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '526f0aad66244174b3d747f91f6334ad'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'allocated_count'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '527b69455ea0409881ff1e93427e1dea'
                        key: {
                            document_key: '93db3e2e57d24ad5bdcf0a35aca4cc64'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5289c71d94ea4f379d7ec157b7c413a6'
                        key: {
                            sys_security_acl: '2b15e729f2f44e45a6d3f004d61f19a3'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '528d987531a440e586555f8e2eb88d4f'
                        key: {
                            document_key: '3f80885f986f49a5b635155d3ade9faf'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5292d1195c094e0585fd332eb4235871'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '52ad9d3028194592af8d118abc33da1f'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52bba1d85ba1467eae75945359023b91'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '52cc5bed413940b08f35b8d6ee243be7'
                        key: {
                            document_key: 'a2d248a6e6cf438f89f0a684607bb8f2'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '52f924ec95454f0da35d114fa7eef14d'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5344aa794abd4a11b2bb9e7901c86b55'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'run_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '535b1eef1f134c25a4b4d5927675fb74'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '539957ea5b4944e1a2b77874f424e2e3'
                        key: {
                            document_key: '243ac562f69447a28820849cbc09194a'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '53df92da94cd4d6e863e5393346eaff4'
                        key: {
                            sys_ui_form: {
                                id: '846a959731af48888ad7ecaee2c78c36'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '49a53dffe82945e7bc3f3f26393e2840'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Description'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '53f5e9d7d65b4f04a7bbe97c43eaab1c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5407d693c2354bfbb915e533ab92707a'
                        key: {
                            id: 'ff6aa015c72d42f7bc159387649c6778'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '540a2affba00460dbeb64c40459afb8d'
                        key: {
                            id: 'e272648d95de435895468bb4c628c0af'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '542ff9b764ed452e91c331353d457cff'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '548dcc1b5526482d9ff1e4335cc4fbd6'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '548f35f64ddd40a594a3a6ee532a5e15'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '54bb979c4bdd4ba9bc695dd2f5fd5cc0'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'kpi_filter'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '54bc3336ab88470d8d8ba5e3bd9ff8ea'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'not_measured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '54c1f92e977b4fe9b82c2490cc9c5ac5'
                        key: {
                            sys_security_acl: '985e2ff30af54c3a9bd12a852227b584'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54ccd0e998fb44f3a0e77a726f8d6435'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'test_log'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '55009ee710704e2da4fc42e8068ec1c7'
                        key: {
                            id: 'd7566c0d0e9b4fa5b386d7ae2ee7528f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '55038c10a6e140bd8b579ba8beabdb86'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5577f21b94194240a5f93d3b7d731a04'
                        key: {
                            id: 'cee2616fda6f49c4ba8e4489e83ed3fb'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '557f1682af414acf9bd39a363bb4aa50'
                        key: {
                            id: '0c45101e81da49a88d8bf2a952109333'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '558d96e012ae4e95a541e9e367cc9656'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '55b2aabbc83949e4ae53da46831d770d'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            caption: 'Results'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '55c91ac3156f423a81b45fefe69e54f8'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55d58c03d1124973a0440c8d71489bb2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'measurement_type'
                            value: 'calculated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5626fb1ef549476a892ea2fad6b4758a'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'date_field'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5631727c3fd5488b9059373c5ad4b2c2'
                        key: {
                            document_key: '8cb35817dfb846aaa89c5746d3125a36'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5631e3669f6e4c92900c39678d56b630'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '563a5c75fd9a4a1ba73912aff0870eb4'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'opportunities_created'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56d3cf5ee0624c11bc556362b0e6d2e3'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'entitled_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56e578f706f24511aa87c751cbdb8f4c'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measure_table'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '56f2527e11b84e79b00ae45c1765c923'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'overall_score'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5715adc63de64f63b2895cecee31e4f7'
                        key: {
                            document_key: 'e7102c7ef21f48bd99edb84320c43874'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '574fc5a99ba449ab8318d6c444042767'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5755771265d2463da2b34a5b87d3c1a4'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'value_source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '578d8ba921a44ea99413a6df79129113'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '57ad26c622684961a809d06ca522dfff'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            caption: 'Timed run test'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '57ae615846b54c8fb34312a209a27b00'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '57b0b4a01c0c42049176b03ddf38b640'
                        key: {
                            sys_security_acl: '769f6ca86abc46c495700c86cffcaafc'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57eeafc978e1469c9ac4b193cfef91c3'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '583fd2c28e3947cdbd03c505bac7b885'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '584dcd7e514b40ac8c657f15a0455e2b'
                        key: {
                            id: '29dd04f515344c35a79f0281b5b96dc8'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58519187eac749bd8a947d265fba58ec'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'current_value_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5851a0a5a4a548cab8beac5d7efce58f'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'trigger'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '585a24c5c28f41b19f63afaecab67e6b'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '586fe7faf92648babdf2bab8db379e17'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '58c09cc028b64e33a0b8251e17495819'
                        key: {
                            document_key: '887f4034fa864bf1aa6e0b72aa22750c'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '58eac88dc49d4a17a2c0bd3c8dd186fb'
                        key: {
                            sys_security_acl: 'af23eaf9824c4f5e94270aece40489eb'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '58fe6d87c649491486d79852055cb718'
                        key: {
                            id: 'e10bde5997734b21beaf0f671faa2c4c'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59319a094e544df7bdd64a54e5d6e52a'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'sent_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '594a5754035d42c3a4491d103a495c71'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59653ab88aab49889f8968c84d6b48ba'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'opened_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '598f39029aac4d7193b74ea6691e6754'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value_by'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59ca367717b54aecaba15db355d77bac'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'result'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59d13e29f0124dfe935a82f6ffe2ed4c'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5a277a882251443f9db6861cbdb10bec'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a6bbaa33b7548cfa0b8c03c01b685d6'
                        key: {
                            sys_security_acl: '5d4bc96700534e01be0bb29fd9c620af'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            caption: 'Assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5a9ec5222df44d74b5c0884a61b25c53'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5aec79ecfaf64c5885dd4dd8f8c20aaa'
                        key: {
                            document_key: 'af747b2fd0ab4c429fa718e3aaf1ac7f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b039ea05e364442a97aabc0c10d4c13'
                        key: {
                            document_key: 'f06c3bc565ec4e6e82b2c4cba4de290b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b899b8e448f412bbf6f8483b691d30a'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5bd62381046c4b169f9aff0f63d685d5'
                        key: {
                            name: 'x_enno_pivot_capability'
                            caption: 'Discovery'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5bff5c1bdccd409f88c42f7c712082eb'
                        key: {
                            sys_security_acl: '92327c6d608b4fcfb629f649b044126c'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5c15f75ea4e54b12a1357ce188f8b8d6'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5c2a0dffe5304ca18b9d29985f7b3104'
                        key: {
                            id: '291660c956b546f29a03d3a99dea203f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5c2a34cdea0e466da97131415184bb38'
                        key: {
                            sys_security_acl: '7922f0234f034a93bf561b5d0aa99780'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5c38295aff2e4152ab9b2822b091e70d'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5c8174a6dc7f49b6920c37c6f4660f8a'
                        key: {
                            document_key: '830c00187ee04b3a8ca93c7fa272330e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5cb2884777744f0f92e8234ce7729e17'
                        key: {
                            document_key: 'e0d266a805464457ae56c0ad7f1982d7'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ccb0500209f47d99ebb8046f0aacc03'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5cdbfc61270744209ee7ff60a8724890'
                        key: {
                            document_key: 'cee2616fda6f49c4ba8e4489e83ed3fb'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5cf82ac4a2944462af499e23846c6360'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'entitled_count'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5d13ae7efca0479688cb47de9c5861f8'
                        key: {
                            id: '311d028c547743439115671f30ef2906'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d5d157037da4e6d90ad1b60cd2d7ee6'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_slowest3'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5d60503bb9254040be0ff6eb80d84255'
                        key: {
                            id: '21ff9018dd4a4720b0d697ae1e4b77e9'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5da99c38b71d4ff1816ee00dfb89c711'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5da9ba3e563c41f2beed34b9fc923e94'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'expected_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5db1b641bca2497e9cedb8f32974efac'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'adoption_potential'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            caption: 'Manual value'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5e0ac5a26a624b028de138be56488d43'
                        key: {
                            document_key: '21ff9018dd4a4720b0d697ae1e4b77e9'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5e4f604837be469798a6bee4352fc065'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5ec43c4bbeae4e9ba3cf639fe56d48bf'
                        key: {
                            document_key: '349c4350ca5240ceb541d6be815a9fb8'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ee2e24160c544daa25e5e44ff6442e3'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'capability'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f0f4473cf6445d187a1b369efd2c311'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5f29564b849b4ce2b27850f7271e7686'
                        key: {
                            document_key: 'd7566c0d0e9b4fa5b386d7ae2ee7528f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f632def6f2a499384aaa8f5a5c305a7'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5f95ff9ef1294a64bd5a10f6578c8c26'
                        key: {
                            sys_security_acl: '3506396e653d46edb2441d4bedaa7859'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6007bcab48224ea985972d003d7b01a0'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6011007b271f4233a99e09cd12ac1028'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '601c3b53e57a4613bf74af31dc3b24d3'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '602224b73f684885a230bd75baca73a7'
                        key: {
                            document_key: '0fd42e31674a44078a15883326e4a96d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '602b934dd26f460a88e1ba23d1b7f87c'
                        key: {
                            sys_security_acl: '4b39eaf4b35f43288f635cc783040e2f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6064cd86411f4f6d9111ddd79524788b'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '606b51348f3d458282e411787d839b79'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '607772b7343b47d897137d536c933b40'
                        key: {
                            sys_security_acl: '9459356932284b5eaaffee7a118a05db'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '60bcf380adb74d8fb434fa53e74f79d8'
                        key: {
                            document_key: 'cb1bb29a5892440ab823adffae102b13'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '610161fac8ad434585dd035d2fa838cf'
                        key: {
                            id: 'b2f8a0c8f2a74f878ee96a6cbcf2f8ea'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '611b6434cd9c46fa85b91f90978fca93'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6123b96eed954918875a814e1de9734e'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'improvement_pct'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6125dee5d79545acba71dd8bafc5d521'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'value_source'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '61378ed7b388487ea9944946f4304792'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6142c0b29408442292aa4e4c43183735'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '614af99f025a43b98f97cdd1abc2025d'
                        key: {
                            name: 'x_enno_pivot_result'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '614f4ff76f5f4f809f48f207b8c7c6b2'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'days_back'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61856eb732a74cf1aeb7667e610dbd4a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '61e222ed118e4a08ab274636f3c8e0ab'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '61f089321add4d18a05c0aee26714165'
                        key: {
                            id: 'e7102c7ef21f48bd99edb84320c43874'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '61f2021830d2488ba810701a9ea0bfad'
                        key: {
                            id: 'x_enno_pivot_login'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '61f28058ebe849e8a3f897093460b001'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'scored_count'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '62184be6336b4441883c87b1d19ee911'
                        key: {
                            sys_security_acl: 'c798928931aa43ee800c3055c0e2166e'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '621f24444a574889a21015b0a3329992'
                        key: {
                            document_key: '887f4034fa864bf1aa6e0b72aa22750c'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6241b90c3b9c450e94e7a3bef42cfc1c'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'version'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62656e2984f84f88b92d67cd197a4166'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'linked_app'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '626c203665e74ae8bc4e3e5e9a450d70'
                        key: {
                            document_key: 'e503ca9a1c7e423bbc22b3f015df4792'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6293204579014f369e9673e21cc3938a'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'effort'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '62af803c9ac9462fb886bb58f5eb2cb1'
                        key: {
                            sys_ui_form: {
                                id: '707ed21668b7432da3a45870894d977e'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62e4403c0c734746b6a94667f05321a7'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'licensed'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '62fdc349d5a0403c8c4f54351b01274a'
                        key: {
                            name: 'x_enno_pivot/main'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6302b90f95dc4d1db328e2ee6dc545b5'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6311679064814388b0915f147d7b74fa'
                        key: {
                            document_key: '7514885695154efe9994185045e461f1'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '631cbae0a1804e8a96fb547727ffa982'
                        key: {
                            name: 'x_enno_pivot_capability'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '637e313a52054976a469467bd0f3aa01'
                        key: {
                            document_key: 'c0d449bfeb134e41a4ca701d920609b4'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63d59f74bfc244b291ef0d88e965c7b0'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'actual_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '63d8a0a1f1e74a489b9164ab46284b17'
                        key: {
                            sys_security_acl: 'e5b3708402674be298b836ac8f0dbdfb'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '63e117b30a7d42ac9ec0223ba61a9425'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '647c7b1a2fd9454d941db12006c6b005'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '64ee0789dad345139c4180385f2e3a7f'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '64fe83e5ebd2493dac0f157b15327d2d'
                        key: {
                            sys_ui_section: {
                                id: '49a53dffe82945e7bc3f3f26393e2840'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Description'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '650c535d57524448945beabf7f749415'
                        key: {
                            document_key: 'e272648d95de435895468bb4c628c0af'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '650c7a011fa346c487ddfe4103f19e5e'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6562262a0f094f458201891abc1af47f'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6567b11053804df4aa501cb746756617'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '65aee2314cf0462e99922ece31a68bf1'
                        key: {
                            document_key: '21ff9018dd4a4720b0d697ae1e4b77e9'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65cb0ab4675843d6bcb9c56498d65f32'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '66191161a89b48d3a344fe633f87e57d'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '66ce57c00193470bbf3fa0526bf57a45'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'capability'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '66f5a0b5a36b45dd8457b674c96ab650'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'user'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6719a72256054ec7bb010b958dbcac57'
                        key: {
                            document_key: 'af747b2fd0ab4c429fa718e3aaf1ac7f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '671c3b9b0f584162a22015d6099222a2'
                        key: {
                            sys_ui_section: {
                                id: '35f40ecfe9a0410bb7efffe44fb25cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'log'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6725ede4a16740b5be7c03ea8d8f600d'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'actual_result'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '672e8ac78c92406395e9d763938b1f0f'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '67c342eb02dc48b2b2b9e98cf08708c8'
                        key: {
                            id: 'ab9d12dab57b4b40b3d0f1a74aac6a95'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67c440ba8ca346a4a15567a3d06b5125'
                        key: {
                            document_key: '349c4350ca5240ceb541d6be815a9fb8'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6839b59e6ad5478c92384199d21162b5'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '68be93abb00b43d488e2e0dbcd63532b'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'trigger'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '68cc08fed7ca40068bcd92837b9b15f2'
                        key: {
                            document_key: 'a3d714cc26e8497bba59a4f4fe91dab5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '6933e03897674839a57b9688d126f2bc'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'manual_value_by'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6956f4c54234436d86b317b5d18a6db7'
                        key: {
                            name: 'x_enno_pivot.viewer'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6957d6f9695541bf94da1a959aafe448'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'briefing'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '698c7a3f0e6840afa2f79c813283aa8a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '69a015e6ea6e4cf3ac730808527d15cd'
                        key: {
                            id: '54e1966a237a472486226b7c2c0d6939'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69aded24aefb4dd299f783cafe94676a'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'full_name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '69c1284b597f4ddb82c62b972d6fd075'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'installed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6a043305415748fd94add3e03cc2a3e7'
                        key: {
                            sys_ui_section: {
                                id: 'cb50c08c10e74c0490783a8aa93c32e8'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Objective'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expected_benefit'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6a3dbacad8f4498b8af9be6a87997f8c'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a460b56193c4b6b865a7e5664ff6c48'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'result'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6a69b0985add4f55aed75cf797a5cc69'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                            value: 'in_progress'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6a722731c33c4a07bcd83dd851aa6497'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6abbfd78ce2645fcbe52e3f173376c4f'
                        key: {
                            list_id: {
                                id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6acf3575c3de439489af945d0a88b6c2'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6b4b33366f624af587226d6de778ba59'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'briefing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6b815b182c4b49a69a970f41a1c7c4b2'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6be2567266d44c81be63e12316b36dc3'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6bedec27e696477399d1b69cd9cad056'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6c60bcfff9064e6eaab4fc270c94db77'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6c681e552bae4f43a898db7fce627e42'
                        key: {
                            name: 'x_enno_pivot_result'
                            caption: 'Measurement'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6c877e94360b4a3093e2410d58d99087'
                        key: {
                            document_key: '0fd42e31674a44078a15883326e4a96d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6cb7ddc50d3c484981650cf92a1ae40b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6cd38e5598604f139a5bfbaf968f59b6'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6cf6435216bc4a28a8c8b99852c1b470'
                        key: {
                            document_key: '6261c987437e4659b65596324b06c9bd'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d14e695cd2f410596609cb9ccefa985'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d1bce226ee540ef9033ea1c47c98e91'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_value'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d289c0145a6493a87c8631398862d16'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6d2e715013e04c2bb624438fb233c611'
                        key: {
                            document_key: '4a6fd9efc05144438e3dd0c77f8081a0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6d517c9ab08b43b4bbdd53a17c7b9fc3'
                        key: {
                            document_key: '7514885695154efe9994185045e461f1'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6d687b192f10449faa5ec60980cd494c'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6d6c47aa8336479da3c6cadef0fdb682'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6dcbfa50390643f9840db260c81da9bb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dd1347d66e14e1ebda49fa942d8800c'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                            value: 'not_measured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6dda74fc4717499b88f076ddcda510ed'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            caption: 'Results'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6dec1bed50d74b72be519e6bda04f205'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6df5f899574a4d949ad50185c9050426'
                        key: {
                            sys_ui_section: {
                                id: '760c4e015ceb45999b4ea4b5f246effb'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6e14675c36474feb827fe154784897d0'
                        key: {
                            sys_security_acl: '024c76b01b4e4f1f80639e8a3741aaa1'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6e33d2ab5a3a4814acd1332bb70fb680'
                        key: {
                            id: 'b293259779e14f969b2b6d2bcd698da6'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '6ed1ad8795d94c7eaadd6e5cfef7802a'
                        key: {
                            sys_ui_action: '5d54632e693c46d98093fe46adf968f5'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f015a443c4a4d73bc1ce3781f39125f'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6f29b493b2ff4cefadf4f30db69a3cb1'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6f482e9a6dee4a5bb26c648dc486fec2'
                        key: {
                            id: 'c3caed3712b64ea29427d6f1c7e89127'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6f605c81a3d94054af6c7d0486276505'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            value: 'complete_with_warnings'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6f975d2fb6fd421790d33243d9328824'
                        key: {
                            sys_security_acl: 'edb841d9a02e49e5aa069e3d32855341'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6fb51fcd30af420ab2e53fffefe82133'
                        key: {
                            name: 'x_enno_pivot_capability'
                            caption: 'Measurement'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6fb6739c75e64b228f26ce2c0aad1ddf'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'opportunities_created'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6fba3640418749cb8b65b1164cf6dff3'
                        key: {
                            id: '8cb35817dfb846aaa89c5746d3125a36'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6fcb9f16add041e9a14f5112cc76bb42'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'days_back'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '700f035b9d21496d9c1f481f19958bad'
                        key: {
                            sys_security_acl: '25c26bbcf81149f79232c2a0ee8588ac'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '702112b871c140ce85ef031f998f0269'
                        key: {
                            table: 'x_enno_pivot_opportunity'
                            short_description: 'PIVOT – Rejected opportunity: rejection reason shown and mandatory'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '70346a81eb5841a49f5c55a00b9d00d9'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '703d511dcc364568abe54eb4a0c7d6ec'
                        key: {
                            sys_ui_form: {
                                id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '9893ab8b4c0f4065a1dc669ab2610139'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'KPI filter and baseline change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '704e291b5ee54f7191d8d9147a77f1cd'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '707ed21668b7432da3a45870894d977e'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '710528eaa6ab4b46be9ace559eb67415'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '714a6d30e8a44c0ca8d0ba36a67185fb'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'measurement_type'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '718c3fed25c040158e0d49dc75b79a78'
                        key: {
                            id: 'cb1bb29a5892440ab823adffae102b13'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71b380e18ca749748b0efe815c9170a9'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71e24c0e784748aabea98859c0d028f6'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'objective'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '71f16a1072c4478486d9af6b5cdeb8fd'
                        key: {
                            sys_security_acl: 'c1912bb4471144bebccd7a1ac734c071'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7204331bd0f34c4f958c3015ced24f7e'
                        key: {
                            document_key: '37890fb9faad49499ae85bcf50705b4b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '721b2204dc1d4aac95e22c236dff6a14'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_seconds'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '72397c34898b467db88c3fd478c0c09d'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72429a4d12bc4d1586137cb29114fb2e'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'measured_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '727e69ac81a249e09b82a675ebe23d52'
                        key: {
                            document_key: '29dd04f515344c35a79f0281b5b96dc8'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '72c08404b7114d19910dcc5565029cac'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '72e3fac83bf241d28063d604e196dd57'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'ask'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7303fcc305b1428c97b5bb970d991bad'
                        deleted: false
                        key: {
                            document_key: 'ad9c6e81cf2f43f7a0a98157bd56d798'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7321b7b375a845179281eb4c8979c8fa'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'weight'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '733aded40ed94f8684675f09618dec8d'
                        key: {
                            document_key: '7f2f0270a549469b917621ff4db8c6b6'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '73ede1f5f23e42ad8ceb54e6d1445ed6'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'actual_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '73fa13780800494b85fd71117bd82c5c'
                        key: {
                            document_key: 'aa2959b5b7ea4a51b0a0257c455c8025'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '744df92d73264317acc68917c8bd6a99'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '74516970502c4949bb4f31d345c64a13'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '753731ffbc894cb983a58ef1371dff74'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7568d8feedbb44d9a9284b73e42da127'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '75924c3cf91241c980b0c55c7ea7df89'
                        key: {
                            test_suite: '25b154a1a32d4e9d89184b08dbd85301'
                            test: '85bf4f9a18a2414eb54d2d9e41ce07e0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '75a1bd39236d4e17a6bb4af1010afe1c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '75fba15e1f984e5cb6399151fd21b74b'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'manual_value_date'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '760c4e015ceb45999b4ea4b5f246effb'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            caption: 'Decision'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '76a0bacf6c324f9a937e23911cbaf6fc'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'target'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77362a7b5c274558836da1c7272eb7f1'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '774cc447374a48bc9354f0350d22cba9'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '778d72a23252469aa566d98a8bb48dcb'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77e07a964d1346b785e34b9c133d33c8'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77e1a516b57542adb6c4a5c35f0224c6'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '77f9898713874f309a732ed9498015b0'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'allocated_count'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '786198414b9644c18ad159fe1df8eb4f'
                        key: {
                            sys_ui_form: {
                                id: '32d9016fff064a15a90e57cf1fd52cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '35f40ecfe9a0410bb7efffe44fb25cc5'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7879a6da8fd04e85abbb122b79f492ff'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '787eb8da68cb49d6b64c8c3d49c76cd2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '78cf532b522349e2870c97487dde7357'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '791ca49127e94ce3acc7a1d4054e56ab'
                        key: {
                            id: '93db3e2e57d24ad5bdcf0a35aca4cc64'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7924b598811243b1936e6380f4112674'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'allocated_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7935d786ae1442ac9b388b387ec3e840'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '795b2630885d4279a18c23b79363cc2b'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'over_allocated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7981791f4be14fedae9bb0bd61493ca9'
                        key: {
                            sys_ui_form: {
                                id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '79ae1f10b9094fe28173533feb41d6c9'
                        key: {
                            sys_ui_form: {
                                id: '846a959731af48888ad7ecaee2c78c36'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79b4c5b2be7c47f8991d9cf8c3086bff'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'explain'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a2948cc0a8744179e73e48b91f7b71c'
                        key: {
                            document_key: '54e1966a237a472486226b7c2c0d6939'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a2ba1c3f3f74200a694dc71635fe8c4'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'test'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a4af18ffc164861acc44b135c7fdab4'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a59e3ffd23641198dfc521349137a03'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'duration'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a9e3db2006a4fb08f82c4e71a870362'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7aab7edf446544d883a49a03b39c09fd'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'run_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7adf84b72ea045d1a3a4da1a5ebe7b7e'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b051e6c44324ad9a29d476b6800b560'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b453689b91543789d649542edd74e3d'
                        key: {
                            id: 'c61ef18f8f5441e386741b8f72672010'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b4d01a9782c40d08e7280f699fdf560'
                        key: {
                            id: '3f80885f986f49a5b635155d3ade9faf'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7b5d1bdafb234afc8b05241435333a8c'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                            value: 'not_measured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b64c34144ca4f929627451ae21bb1c7'
                        key: {
                            id: '3d49e196933d4062a4d55b84afb5d507'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7b6a67e05cdf4a8c9d40ff3413c7423f'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b70c4d9012a4a51945f7d57de7f74d1'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'not_measured_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b7b8ad185ad4150830f564b06529f1a'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'linked_app'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7b7bfa90c5214aa694cda89f023bd39b'
                        key: {
                            id: '6261c987437e4659b65596324b06c9bd'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7b85e03d855542c4a609f8b79cce532c'
                        key: {
                            document_key: '2078959c055541358619e1d71719ebf0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b97c68e43d34d03a60a4234091a8cfd'
                        key: {
                            sys_security_acl: 'ce91d3d26e2245de8e12d62f2c7e8af1'
                            sys_user_role: {
                                id: '522249df388c4eed9cd2569ff4faf273'
                                key: {
                                    name: 'x_enno_pivot.business_owner'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7bc552926a7e4c948367afc3ce9ba1ee'
                        key: {
                            sys_security_acl: '9e6c995a6092430b8fcd0522e78723e0'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '7c1581689e424b5b8177a35f71fee6a5'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: 'b598d9ea190a4a9bbb3e9600f508aa90'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c5a4005bbf8445ab4e501feae8e963d'
                        key: {
                            document_key: '0bdd02e8ffca41a4aaadd00988014fd5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c6b881e63904650ba7153f811368d45'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'value_source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7c96d258610d41cf87d2cbcd66406fdc'
                        key: {
                            id: '55e5ec8ad30d41f69bec0aaa6d8941a2'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7cb6f1ef423c4c21b01d93824db65e74'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7cd6452fcd7e4a33bf528e1c8d3f466d'
                        key: {
                            document_key: '189e47191ad84efebf8c1c785d679139'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d50930bd6434d17a7a941d5a2931c76'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7d5be37e33b9486d8cf6e8a8f6701a7f'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'result'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d612239b29e48d1942ded6b752bbc79'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'owners_bulk'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7d62564f57404cc7974fc7c3a2f4c5dc'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'duration'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7d9ab5ddbd104a9483609797c6815892'
                        key: {
                            sys_security_acl: 'c129840b832e40b4a587008c801b466f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e514ce6a01f478f8ab10e0be0e350fa'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7e730fe2338b405fbdded1ca28f0265e'
                        key: {
                            document_key: '34e623d0f39049aebcb27286106e9c9c'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7ea26e68f6994da6bee737de632e4419'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7eac814f1cd5469faa824b41846f5ea0'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'direction'
                            value: 'higher_better'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '7ec29554fc5f4e1ab5060cb24a16ef6f'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '3a80675f8b4a4741abcdab3a0b91d244'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7f1dfe52285e47698a1a5d291edcbb7e'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7f57b72a96ac4058942313a1a64c49d4'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7fc21589fb5d4d598082520cdaa6cdfc'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_slow_capabilities'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8000525c07984e7a9b84ef857e8236d0'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '803bbf23660f4ded8af1797084f82b4d'
                        key: {
                            name: 'x_enno_pivot/main.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '804b938f9fdb441fad595131d01724ae'
                        key: {
                            sys_security_acl: '5d9616d438e446baa65ddefeac4aef8a'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '806f01cd21da475b9e7bda6a3d57bc97'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '807854dfcf29476aadae5ceeb50d67dd'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8093b4b4b291449db0bac02ead2cbf0c'
                        key: {
                            document_key: 'f4f3b4f73c124048b3df1719a7d9ee24'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '80b735cc3a67486daa0d67a1b0320468'
                        key: {
                            role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                            contains: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '80c1a89fe0e6496182fdef0cd64842b0'
                        key: {
                            sys_security_acl: '31e3edfc017340498ab909597becd3fc'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '80d80f181aec492b9c774c4fe7cb730c'
                        key: {
                            document_key: 'e10bde5997734b21beaf0f671faa2c4c'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '81400b5770504ec881bbebb93558147d'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '816198d999c84a31bdc86bb765252f63'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8167fe693ddc44c0afcc56b8c94a677d'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '81955ef6aca4434d9d41df235a64b320'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '81f12ef682be421c88ac7830ee9f7b9e'
                        key: {
                            document_key: '4ba4788191594989b75fc739ef27be0a'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '821f4e8156ae49bda94e202f681efbe6'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'utilization'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '827134a7186348c6abf511c42cbffec5'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '82c078212df94a89bfcc498919942931'
                        key: {
                            id: '830c00187ee04b3a8ca93c7fa272330e'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '82c6a2af30cb4ad88dae570aaf1d62f1'
                        key: {
                            document_key: 'eef241344c164c789fa7fbf8753c0b3e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '833853c8ba8b4ad6ad59f2901fa04936'
                        key: {
                            document_key: '1e9e7d8b93f1487289a066aa9ab42aa3'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '834c5a2ac44949feb10140df82a87af7'
                        key: {
                            ui_policy: {
                                id: 'b72fb1d1a87a405883680fce96613aad'
                                key: {
                                    table: 'x_enno_pivot_result'
                                    short_description: 'PIVOT – Result reason is read-only'
                                }
                            }
                            field: 'reason'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8363452402334213b465790262787990'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '83919fde5df94b3a97d84dd79cc08aae'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83a263ba36904e039e2f98c02df8f51d'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83af1d860cc4405baa3aa8fe0ba5f612'
                        key: {
                            sys_ui_section: {
                                id: '3c39cb2a0f804c6ca902dd1bbfbabc59'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement filter'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measure_filter'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '83cb921aaeba4296abecd4d99d50af7a'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'email'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83dfb34409f44099b805f550b039cac6'
                        key: {
                            document_key: '218651b34ed541c490a64e8f38b01d6c'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '83dfe207daf44752b7451f3e1bac3322'
                        key: {
                            document_key: '15a8041945294632af10ba77f551951c'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8454673867684e20b618cd197be9c0f9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '846a959731af48888ad7ecaee2c78c36'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '847b55f5525145d294ef58f2e84b15e0'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '848e12cbc2174d2fad52e28efa3d3f28'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '849feab697874dd59b63001015a40df0'
                        key: {
                            document_key: 'd7566c0d0e9b4fa5b386d7ae2ee7528f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '84a8c2135b8c4d30b44647f29365119a'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '84c4a7eda3c54599870d19ffe74b55de'
                        key: {
                            id: 'e3a5e7fdb7a649fb9d213b3226717499'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '84d124ee27c84673bd0202ab3f6c6010'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'gap_resolved'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '84d1b9d09a9146d4a32eea8ef420497b'
                        key: {
                            document_key: '906fb6733a144ad5a1bb8b0891f3f8ea'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '84fb1f1501dd4c28a29daf79e0b99fc8'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8523764285b945adadca8c8adcfbc77b'
                        key: {
                            document_key: '5e2e36924ae44635b3bb50555860bc97'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '85441b0a1e0b486cb62474b4f6f458e9'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            caption: 'Test result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '855ca1fc5ef84bfe97345d5834394ad4'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'trigger'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '86109f23204a45c2959308b355396e94'
                        key: {
                            document_key: 'e10bde5997734b21beaf0f671faa2c4c'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8616bfed9956401ab6e460233707a1c2'
                        key: {
                            document_key: '9408d380c54c4ec0b36fc9d04cdb14a6'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8620ed80ac1e4d3fa176167718d5e30b'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'done'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8657c8525f4f4a198c5fd14accbdd0cd'
                        key: {
                            document_key: '70f532acab9e4593b78a4f29619d5326'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '86ac9ac810d74b9996c13e9aaf66800f'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '86d7818506964b0494709dfd622278a4'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '86e93492f4d14cceb83d852add5f05ae'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'improvement_pct'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '871b1d1980c64ec09ca5281c623c4b4c'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '87381e34572e497b97012df044e714d0'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '878384cfb0624e88a3bb7038a01987e9'
                        key: {
                            document_key: 'e3a5e7fdb7a649fb9d213b3226717499'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '878bba847a8243678054659dea8d54a8'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_status'
                            value: 'fail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '87a41ffdfa684361ad8a11c846d813f2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '87ac340af76e482f8f40a099f3a60880'
                        key: {
                            sys_security_acl: 'b67ed4f353f2441f9cebef81021cc8c2'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '87ef2a3a1c964308804b5547b6fca43b'
                        key: {
                            endpoint: 'x_enno_pivot_user_guide.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '87f8029706a94856b511d5087c78eb3a'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '87f8b740b55244c9b6ecb479359ea20e'
                        key: {
                            document_key: '00813645c08d4684bb3d10dfa1b861d8'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '880c5aefbd944d0e859436b9c23e8676'
                        key: {
                            name: 'x_enno_pivot_result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8810cb6199324c158cc096aa043063f5'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '889e0d83d5f84d78af721f7368624c7e'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'test_log'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '88a80b1dc39c41cfaf33e783856261ad'
                        key: {
                            ui_policy: {
                                id: '702112b871c140ce85ef031f998f0269'
                                key: {
                                    table: 'x_enno_pivot_opportunity'
                                    short_description: 'PIVOT – Rejected opportunity: rejection reason shown and mandatory'
                                }
                            }
                            field: 'rejection_reason'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '88bc6b197ec74ec983d949e86b45dc1c'
                        key: {
                            document_key: 'e0d266a805464457ae56c0ad7f1982d7'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '88c7c88b7ea141828e8798085d3c919f'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '898d917f80c24a35b3d56304793fd0e0'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89a70ec63d244788a454cf59a5ef46e6'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'manual_value_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8a09405f489040ffa41b110a86f95c89'
                        key: {
                            sys_security_acl: 'c2fea43588564e12838e21769669ecdb'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8aab3644229847fa8b5a3fb3555d4d97'
                        key: {
                            sys_security_acl: 'ebde995a006b48e8a40f0fb480e418bc'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8ad14e2b107e4ddc82c3f39758fccde8'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8ae864af05974020a245e2b11d4d5820'
                        key: {
                            document_key: '15bf8164e20245159d68d466e182b4e6'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8b2e71d03f0a4d8bab93276ca4e750a4'
                        key: {
                            name: 'x_enno_pivot_assessment'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8b45e6007fc74ecfa0d18a4a9052d58f'
                        key: {
                            document_key: '0e3af6da442d45bca9c4717a6d2eb599'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8b63b154cbbb492baadb537316a1eeb8'
                        key: {
                            document_key: 'a2d248a6e6cf438f89f0a684607bb8f2'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b95924de3a74747ab3ce3882eaf4b44'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'spm'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8bb7a0c2d480482084f69fef7fbfabc7'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8bdb226c47e34fcca9957e40482ad974'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'idle_licences'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8c68cb6bbb904e73b0c8786676a8b79d'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            caption: 'Roadmap item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8c7f9b493f4e4e66991723b928d003d1'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'entitled_count'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8d528ca13fe24fefb1ee9f7dfc130d83'
                        key: {
                            sys_ui_form: {
                                id: '932fd5545ee34303a4e104b524e39ba2'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d5b74575bba40b0bb70bd11757aa179'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'manual_value_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d87db72007f4fc0ab11012d09762551'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8d9abda576d44c0ea3a6f290bc26f979'
                        key: {
                            sys_security_acl: 'b8d79ea1547b4f729cd8146df6e010d8'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8ddf54973d334966806987f2c67a6bc5'
                        key: {
                            id: '4801386de9394dc18bffa9bc33e90dce'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8e577247141d4e2097c07f5b3f420dee'
                        key: {
                            id: '9518c34f3da24d2797e0d1bf7849521f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8e6ac6ae13aa4f60bc1181259354ec19'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8e7fd4c5f2f743358b0ad949995f57ed'
                        key: {
                            document_key: '243ac562f69447a28820849cbc09194a'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8e8ae769e8a547e7ba00e9af4172f02c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'utilization'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8eaead187f2e44b2b19bc46e2ef0aff1'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ebcbc279cb44a82a6500aeb5c34bcf0'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f09acd99e584a7fb30f360fb4ad08e5'
                        key: {
                            sys_security_acl: 'e65984205aff4cb295e3d587223d21d8'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f14809e5c5c47f38316fe5c229c3f41'
                        key: {
                            sys_security_acl: '245ce6b5eea24b2396833395f580f42d'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f414a586fc84e538160f980148cfa64'
                        key: {
                            document_key: 'f5a290a2f758462987403c19d3b9d3e2'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8f4d33b453354ee591a2923161581732'
                        key: {
                            id: '4e24048bf6b74a54a9facfdfbcfcca2e'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8f642cfe51974ce6a8d87f5b0c5b95c0'
                        key: {
                            document_key: '9afbdc46017848e38362f1516e8afb77'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '8fac65e4d05241d3b24643b066bd4017'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '5113a8f57b7c40d49571bf88336588de'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8fb34b01049f4efc90a90d04d1e0b962'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'overall_score'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8fcbf64b6cd443618ae0b10b3026ddac'
                        key: {
                            document_key: '52188ef787c245c5a946360c370e351e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8fd07ab1cab14a1c94197041f5f04a9a'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8fff8a47440749afa962043d3f625201'
                        key: {
                            id: '6dc45eaf30564634b7d8efbcad8eb9ab'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '901857db77bf4146ba21f8a0c6ac1a59'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '902c9911100a4840bdfaef9af29ad339'
                        key: {
                            sys_ui_form: {
                                id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '904abf0012e344ebb2fd4f645b7a7b4a'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            caption: 'Opportunity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9083b098570842c5b2c129f6a0e30722'
                        key: {
                            sys_security_acl: 'bae4a3ecaff44752941f3a075442abbb'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '90bc5aace3f844d7985256c1805c1038'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '911fee113add4e77ad915c32e873b4a4'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'trigger'
                            value: 'run_now'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '913f63e576fb4b1da7f6901220bfa4f4'
                        key: {
                            document_key: '1dfab9ffd0d5417985130e9604ea124d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '916e6f1d222f4f6cb98076358b49d2f2'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '916fc8da69ee46ddae0905d9d68f85a6'
                        key: {
                            document_key: '5e2e36924ae44635b3bb50555860bc97'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '91df50b5d9bd44c19cb8958c5627281b'
                        key: {
                            sys_security_acl: '46cf1543a9404341bb6db7b22095d6e3'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '920b21e51e9d4b0e92849915d88d3162'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9219e87f374c455eba9376642238ec1c'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'value'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '924bee15773e488c9e28b36eda9398f3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '926028f6664e40589fc3c20c2c91b721'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '928a1432181a4931905213b4d2c1af98'
                        key: {
                            test_suite: 'fbb6d5e6c6f14957a8109a32a49fff3b'
                            test: 'ef11c323054442218738dcc0166ee07f'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '929b476aa8d443bcbdc0c33055899e15'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '92a15e59583c40ec98f4989a80707e6d'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '92cc340fc62c473b89790e3379934d22'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9311849b1af949ad9359d0cb7598dab2'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'days_back'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '93140c97f2f74de58cf722ee1271f699'
                        key: {
                            sys_security_acl: 'c37f4210706e4a6a9a04f44a37dbabed'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '932a85e38b4240d181500966643a8fa1'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'licensed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '932c92eed27b44eaa180e613dd3b1ed3'
                        key: {
                            sys_security_acl: 'dd4a9327ec01446da972ab13ea9d8c66'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '932fd5545ee34303a4e104b524e39ba2'
                        key: {
                            name: 'x_enno_pivot_capability'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9353ac22989c4413b9669f961c968384'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93570e605ae64f469cd498f9114ffc92'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9360c2ed8a0043db80bb9ffd259a62ff'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '936bbda8e90b4d4daeeba5a6bd17c98e'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '937603adef144b86ac92bc5525f253ca'
                        key: {
                            sys_security_acl: '29348502442d427fb13385cf1586df73'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9382c1e0b05a4eb19cb29b04f0911fe8'
                        key: {
                            document_key: '4a6fd9efc05144438e3dd0c77f8081a0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93bba625552b4ba8b7b6e683e65b2be6'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '93dd550fb87c4532ae78d3d8aa95dc0e'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '3dc74d186d334b8c8c679345a0876793'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93fe0ce7ca5b4447a2b59eafc1f384ad'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'direction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9457f9ddef6b4a9da7d479db74f2be8d'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '945b069353494e58afc64802240156be'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94671f4dc60a41519a442caef30c5cb3'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'email'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '94765fe8bf3b4b879c4b9d3fec7b1d3b'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tested_at'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '94ed1394f26a4b779df61313d2b61995'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '94ed5be4ea5646bea8054a54b27e3fbe'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_value'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '94f00febc40a497084198297a46c6070'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_threshold_seconds'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94fe03ee90494d5b9b4aee0f4d357b75'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'tested_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '953d0dabb49f4531898b5ce8e2b4f78b'
                        key: {
                            document_key: 'b0c080d04e6e42f0a8a196631444f310'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '956418d08a8049d5a3e5579900d3741f'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'baseline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '95a9e40b03ce48b6a503c62ca0035cb1'
                        key: {
                            id: 'e503ca9a1c7e423bbc22b3f015df4792'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '95bd103c95224e42b93ac7cd44c0fe1b'
                        key: {
                            sys_security_acl: '3c366cf524bf484d9cf1d5d271bb8d26'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '95d495b8840740b986b3cd89e36496e9'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '95e27d793b1a4f71810ea70353662d1e'
                        key: {
                            category: 'x_enno_pivot_support_request'
                            prefix: 'PSR'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '95e41ea651da41f3954a9a502e0fcf09'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'not_measured_count'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '964d499d55cd41a6aabdb076b6353bbd'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '967755e3ed6d42dfa1e129e6cb507b67'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'over_allocated'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9686824b63ca4db3a01e2c6bb1849256'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'allocated_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '96ab3865a21945b1ac4d4d84f3a04742'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                            value: 'store_app'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96afd9860cc941fdbf5b1d564037ea03'
                        key: {
                            list_id: {
                                id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'run_by'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96db1283b4aa407787ce0d8be73f6cc9'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '96f053fcf3464050a135ba5eae618d3c'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'measurement_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9714eed0d34349bdab7ab0c016847f62'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '971c1bc69cb04a2caa3bd67975a17c0b'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '975c89f98e8d426db0a7db068ff3ee72'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '85662ad18f214f2d9b7441fd3fa6017a'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '97c3d962e13a46559b873af4eb5eb2a0'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '97d47743d66e4ab5b613f5c9969841c8'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '98019630aaad4a138fcd20372a5566f2'
                        key: {
                            document_key: 'c5a209b603754636b967bf54573ddc56'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '981af3aa4bda48148f6d04cb9b75b735'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9833ef5b2889469ca851e882a640c013'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_slowest3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9845a29c5b5f4c6dbac65d9feb53d21f'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '984b05fc184d47e9b0277d90d90b344b'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '988a576703f445a18b6cd5e7044d9fdd'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'chat_action'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9893ab8b4c0f4065a1dc669ab2610139'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            caption: 'KPI filter and baseline change'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '98a7b6139f44460596f9b11b5c0a43b7'
                        key: {
                            id: '218651b34ed541c490a64e8f38b01d6c'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '98b47620a5854e6188b52962adc2ea41'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '98c2fd2bf234476e86106644eb4ff441'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_impact'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '98ceb6fe3ffb4c3dbcb3ed2b8beef268'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'weak_outcome'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '991731befade45b08d4e6f31f30d6cdd'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'run_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '99514aae21124002ac7c1dc562eaa941'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'measurement_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '995d41941a6e47229c052973b66d913e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '99a85afa6a3d40268f98ba6823bfa9ce'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '9cefba9b2f7b4f049566f09003741369'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '99ab60a754bf4ca6bb45d2662202b295'
                        key: {
                            sys_security_acl: 'fe45d00e54cc4a36b43ac4874a9f5f8a'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '99d48868ca37478cb9367b3d3ac8de1e'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '99ec879b4e9e44fd8c7de1827df1867e'
                        key: {
                            document_key: '15a8041945294632af10ba77f551951c'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a441bb795ee4406bac63a8c1b1d5db2'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'filter_used'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9a5eacf8f7234b9288a153817707aed8'
                        key: {
                            sys_security_acl: '00d0d4cdf3454747b591d352e9f82a2f'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9a65e6bef21243f4a803e838ab5ea968'
                        key: {
                            document_key: 'e0263c79f96e44d0b629fe0805063ca5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a7e1b8464a14ef6a3f15d9d88ddc7b7'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'target_value'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9aba508512224cab9973b207cb19b8ab'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ad43534e9b449d6b5196c3c8102063c'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ae38c9617504cf5821705b27e0c5911'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '9afd6306e4d14507ad0d6de79ab41511'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b5b15912a9e484e8b2a33af26040ff5'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'trigger'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '9b68473417264a0cbe9e4afd1947b3e7'
                        key: {
                            sys_ui_form: {
                                id: '932fd5545ee34303a4e104b524e39ba2'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b7a324bc8ab4aa48d00aac91ae82aa7'
                        key: {
                            document_key: 'e63f58f9cebd46a9b9d7782e5cb33f2a'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9b8ea725cc61493ca610ae5248d44998'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9bc766ccec9b4f9bb1fca0fcb7615cb6'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9bd51df2d81a4459bec14c877a4853c9'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '9c76984ed0a24d819eeb1c24088cfa3c'
                        key: {
                            test_suite: 'f57f431d57c142d1a84af623b24d6ae3'
                            test: '6dc31f42b0074aa1b9d88fc7f2d2c54e'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9c7f8b16e0c648d38cdfb47c7a033c06'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9cc471c77d56498db9ccf79a5b842d58'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ce59595d2684799bac583de43a06d8a'
                        deleted: false
                        key: {
                            document_key: 'ad9c6e81cf2f43f7a0a98157bd56d798'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d32361b627143808c33d4e409e54d16'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9dac7db183e64ed0bbd560f23ded09a4'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9db120d9223f496e87d78cfabb746f5e'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9dcb5516b5d844b99c67c27d614c5bc3'
                        key: {
                            document_key: 'e503ca9a1c7e423bbc22b3f015df4792'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9df58b6d6b09414ca43ccd7706c479d8'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9e11f60935ff4f998b0be0f82c729c39'
                        key: {
                            sys_security_acl: '4b1e07fac7dc44d491271e8970c3211f'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9e29207601204dec8bb089adab023ef9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e36b0d758814eff997b43f2ede424c4'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'licensed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9e37d31b390a4a5cad5e1b40e627e373'
                        key: {
                            id: '022cc2f260314ef8afb860882b2b4272'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9e541a06e8ee4dd480bc16e9e372f3ee'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ed88bc5c6334fb2924ab6dba6260eba'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ef1e190cb6140cfa4b81c12ed28685d'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ef1fea018304e68a1e7b067e4b0d481'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9ef79c753e404f1480ece0f598de76fc'
                        key: {
                            document_key: '6de099a2ecff4be39a5d04bf2a2d7a3f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f096b0acd3e45389904470c56b2c0e1'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f4c2c76c6d0450e9e06dfb7b64d27ff'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '9f6ebc9b617e4411aec498cf6253473b'
                        key: {
                            endpoint: 'x_enno_pivot_admin_guide.do'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '9f8483b037e54b46a276d2424b7bef1d'
                        key: {
                            id: 'b0c080d04e6e42f0a8a196631444f310'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9fb617b3e56d4193ba3a8c776ca09862'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9fb9b8211d3447c2a93c3a23cb75040a'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a01b860b7d1f43bcbbdad4a3b314ea1b'
                        key: {
                            id: '7718dbc1332f488b85b2197a08812b23'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a02db1d8d9f6427db18a086de41952cb'
                        key: {
                            id: 'c7b09df82ed24d08862df0ca230f25a7'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a052794198f44742817a34658d71890a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a06d8e9bf1a34666859ca73a8416dd06'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a0716a60e73a49cd8b3220873946649c'
                        key: {
                            document_key: 'b2f8a0c8f2a74f878ee96a6cbcf2f8ea'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a0948d040df64bd383775719f9e4541b'
                        key: {
                            document_key: '34e623d0f39049aebcb27286106e9c9c'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a09e619a33294c77b3d0a4bcfea95f66'
                        key: {
                            ui_policy: {
                                id: 'becea799583a4850b6228de6f0bc7063'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Calculated KPI: table required, manual value hidden'
                                }
                            }
                            field: 'kpi_table'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'a0d6c46ec67f4206a3f1d416d2108961'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: 'e12785465b664fa2a96272be24ac776f'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0fe4ae8041e4bd7be3981dac2c4dbc3'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'measure_filter'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a118552664464315b9d6e10beac07225'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'itsm'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a169c1ca0ec34f1f8bcab22e9e0e4238'
                        key: {
                            id: '6a12d36bde834973ae27c79d4766226b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a1be37de46ce4a9ca3cc88e5c9f449ea'
                        key: {
                            document_key: '4801386de9394dc18bffa9bc33e90dce'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'a1e0af27431548b3a2014c67d60dd471'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a1f7bca9b99648b8b0a3e8872ebe1cd2'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a2296100190f4d44b0785e20e7d34884'
                        key: {
                            document_key: '77c02654e664449ca166b31306f38509'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a25b2d66bb5545fb960d421e30dd87f3'
                        key: {
                            id: '3a51949faba74959a4cd6cbc24a6f3c5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a2fa3b79e7a84422b50c0df01bd803c4'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a302345879ed4a9bbf028f6318ee2ab5'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'manual_value_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a31e13a36702450d8f413c8ac59feabe'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a31f549e66ab40b08bf388102d347e20'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'briefing'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a335420d51014d4889bc3eb1fd21f91c'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            value: 'discovery'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a33a7982a4524c95881486b518f73090'
                        key: {
                            document_key: '906fb6733a144ad5a1bb8b0891f3f8ea'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a368d1d36480411f8c63e3dc42ad8898'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'version'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3a58c813c7f4c54adfefe14a4dad0c8'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'owner'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3c4f22c814442dbacdeca7bd13ebfa5'
                        key: {
                            sys_security_acl: 'cffd163ef0ec46b8b88fb9deff50cf57'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a3ed6659f3304f739c6a8ee9a7df20dc'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a4114d6a0c2f43a9a3f8cfa0334015af'
                        key: {
                            document_key: '4e24048bf6b74a54a9facfdfbcfcca2e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a543c478537543e4b8a7e242b6cf4580'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a5597227c6744294bf71575e73f64c7f'
                        key: {
                            id: '9408d380c54c4ec0b36fc9d04cdb14a6'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'a58b49ef735f4d71a304e5ab270490bb'
                        key: {
                            table: 'x_enno_pivot_business_outcome'
                            short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a593009b41e54388b1b4e7026a20b7e7'
                        key: {
                            id: '340d4a9758f84c8ba5024d02333da41b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5a74ac0d1c04efd99b3f176f61b6f28'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                            value: 'resolved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a5b5e42c02864558b060463395f81ba1'
                        key: {
                            document_key: 'c70babc4779d4c18aac949d7f8629956'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a61b51f216f54d77817e5ebcb8170ceb'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            value: 'scores'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a62d0de010fa41948cde26fd8fb95599'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a63737c883ca4c0eaa5f667b5c723ab4'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a64fa80791ed4b20a27eb77cce1db0db'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'a66dff1ea84e46cda0eb4e799556277f'
                        key: {
                            test_suite: '25b154a1a32d4e9d89184b08dbd85301'
                            test: '94561c86085f47f0bb463d03d08ab9a2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a69212ca0a8c42f98f7370fbdfb8132a'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a6d16b99bb804ad993962b8c2aad89c7'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a6fbd031268e4ebf83311a4c926b6a8c'
                        key: {
                            id: '9afbdc46017848e38362f1516e8afb77'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a7198822394b401785526f2ae4a40304'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a71b151e9673403d983c268560bc0d31'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a721303dd3b8420f8981fa3088305e18'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a73efe3a17d94468b658f96d48c9fa1b'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision_detail'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            caption: 'Run summary'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a78b77cc40d244eeb270f8cafc537ff7'
                        key: {
                            document_key: '3d759b3b491a432396a1f4ec88b2d10b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7c511d80ac841c8983cb4397dc9e886'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_status'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a7c6129672c145f59d44f0a5a467540d'
                        key: {
                            sys_security_acl: '87c39790dbd64befbf004905042c2d56'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a7ef84606dd9447c81d8212b664ab1d7'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'a7f2dd0d4ff141f18bcd20cc0afb61cf'
                        key: {
                            test_suite: 'c94c4fd9003348b895660a39b49317d1'
                            test: 'c1ab082b9cf74536b1c9820f3db8e148'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a80ef45d9a474cd6adbb30e0d5ed9b6a'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'business_impact'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a81327cfa9fd47298fea9925886683c7'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a81c638595a24167863abf6f93ae2876'
                        key: {
                            document_key: '6de099a2ecff4be39a5d04bf2a2d7a3f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a8392165f1cc4f0cb58f0c27a52db612'
                        key: {
                            document_key: 'f488618634e8404baaadfc7f62f4bafd'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8698abd18e2452793ed8b882e4fdfb2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'target'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a8859bbf8757418fb3b861f2435edf32'
                        key: {
                            sys_security_acl: '5b07cebe9d1e437496ed6af6865d2af3'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a889c0ab7fbb4924aba42378097bb038'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'direction'
                            value: 'lower_better'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a88e518ae11d417494e282f15f6ff617'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a8ab7f361b0a4c0cb9ccb50445b1d139'
                        key: {
                            id: 'f97c24c456e24fd0b505621319bbe476'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a8bc931125d14f459fc94f774a6221d6'
                        key: {
                            id: 'f5a290a2f758462987403c19d3b9d3e2'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a91ce8e9906c4a419520d07075bcc88d'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'value_source'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a938311be9344514a1d2816a7520a9c4'
                        key: {
                            ui_policy: {
                                id: 'becea799583a4850b6228de6f0bc7063'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Calculated KPI: table required, manual value hidden'
                                }
                            }
                            field: 'manual_value_date'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a938cd095c8044ce94ccc7d3651ed11f'
                        key: {
                            document_key: '52188ef787c245c5a946360c370e351e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a93e99f0ee424129948a277dd825f25c'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'table_name'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a948b5b34c4d4bdc99a0b104ff89d312'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a98a81d1ced54055b50d09382bb3ba61'
                        key: {
                            document_key: '9518c34f3da24d2797e0d1bf7849521f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a999fbb1a7a442cabb71cadc5c3c0ce3'
                        key: {
                            document_key: '686ee3f1c0b644638f56ffa0a0d80e76'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a9dbd20ade674bed86345a2bfc601b3a'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa0dee4d4e034b37940f8e7162850edc'
                        key: {
                            document_key: 'effdb769a27d40c6b81182f426a6eff0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'aa502e01a77446478b412e566f7c8214'
                        key: {
                            name: 'x_enno_pivot.security_tester'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa51ded972294674b1070508046252ea'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aa82986b454645c5a78d121457a8db07'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_table'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa8395e8e48d4df68b335e2431b9f1f7'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'current_value_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'aa9ebaf17d0948ea8537df2a7b5912e2'
                        key: {
                            sys_security_acl: '2a7d78a4d4c3480a888cc6e3879506b0'
                            sys_user_role: {
                                id: '522249df388c4eed9cd2569ff4faf273'
                                key: {
                                    name: 'x_enno_pivot.business_owner'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aadf30dff6c54855b20628a4b06bf4c5'
                        key: {
                            document_key: '9f41706713ff4583a8b107d4ad4302c9'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'aaebf138612f418491db97f555a72e7f'
                        key: {
                            id: '5e2e36924ae44635b3bb50555860bc97'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ab0501d97d934660a2fc628d98b7cc93'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'ab125f3668f2439b81a823ae07e55ecf'
                        key: {
                            role: {
                                id: '522249df388c4eed9cd2569ff4faf273'
                                key: {
                                    name: 'x_enno_pivot.business_owner'
                                }
                            }
                            contains: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab38458d6b6a4e058dbeb1a2489166d7'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'days_back'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ab4d2c5c30224ad6be3c96c130f25b0b'
                        key: {
                            document_key: 'd8f7dc4ca9ea4eb5b07ba4465fd6af13'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'abd559be29d34dbc8bc2ccdb6f4e3348'
                        key: {
                            document_key: 'f4f3b4f73c124048b3df1719a7d9ee24'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'abdd2c1edbc348f39f106f505306ed63'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'product_family'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ac0b0f2714b64734870b370ad6a2c55f'
                        key: {
                            document_key: '0e5a67f26a4a48c4b3b006ba114cf292'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac75dce931ce4d349af006a36363368a'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'acd3e00e35d34876b14a2615e44a6ee6'
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_slowest3'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'acd7375dde0348208e8244ca0cb57e77'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'acda0db1d5764e19a9ae06cb60cccf3c'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'date_field'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ad37f4be0ca24cc780e13831db906044'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            value: 'workspace'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ad3cd7e8fb1f444e8d3e0565c21db127'
                        key: {
                            id: '178b8f5ab67f400dac50b8641468b8be'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ad66e4b0e79640e9b04a0bd62bde2300'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ad682df9180a47618e6f1b5a9c2de2f6'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ad859df2190b4a75b888c49747dc001b'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ada464a0dec64ab28005758a71478850'
                        key: {
                            document_key: 'bb96debb00344e37b515c0ae49b51dfd'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'adbd87794c70416c86f339baebbd887d'
                        key: {
                            sys_security_acl: '93d5df8b80a74fd98b90bc0769a6b47b'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'adce3abe284a42bfa897dc7c1283e3aa'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'ade53acb98254056bb03aad597b27766'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: 'cf0ed311021c4bc9ab7a1a2a6e0a7e0d'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ae43edfd252a431190d5d5c221d6658e'
                        key: {
                            id: 'bb96debb00344e37b515c0ae49b51dfd'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ae486cd558c04300aaffe9ee6e3dba14'
                        key: {
                            id: 'e0d266a805464457ae56c0ad7f1982d7'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aea52f5db57241fcbb4752d1904443f7'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aec82a7e199b4268ac3db1ddf9672071'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'days_back'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aece2aef38284e07b00d8152c7da5c66'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'af054e0f97274f6db1dfcda0ce22d4c8'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'af2064a39f5d45efbc1d0ec4d27e2333'
                        key: {
                            document_key: 'bb96debb00344e37b515c0ae49b51dfd'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'afa68f505dea48cd890acf28634974d5'
                        key: {
                            document_key: '16276da57dc0435f81c088ed3853d81d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'afd2d516257b4ebebec724602b99bd4f'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'owner'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b0209efc3cad4f1988f3d30cd453dfde'
                        key: {
                            sys_security_acl: '7347e0750d1e48afb51ed232bd7892eb'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b02cbb8920024718a95519c1e6ec0b9a'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b04574e82efc48a88563aa08e97505a2'
                        key: {
                            document_key: 'e7102c7ef21f48bd99edb84320c43874'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b04c8ca8e67f468ea0aa67a2f5b990b2'
                        key: {
                            id: '77c02654e664449ca166b31306f38509'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b07ad25d3cf14b2fbe8353395652e837'
                        key: {
                            document_key: 'a4448bfce0994e99afc0c0b16678cd1f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b09468f2798f4e1bb65dc78d40ced533'
                        key: {
                            document_key: '7718dbc1332f488b85b2197a08812b23'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b0ce5c18f66b46a5bad9eb15017711b2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b11c1a8d5caa423abd29b043209a7708'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b122cebeb2964fafa955208016970578'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b14e9dff570445bb9e712a67a33b7351'
                        deleted: true
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'value_source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b15f398a9bfa4d2d86f93cd94cb95d0d'
                        key: {
                            document_key: '16276da57dc0435f81c088ed3853d81d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b16af10fc7714e57a6677a636b3ed03b'
                        key: {
                            document_key: 'c423ed9adfb94825b260df19eb8d8bf5'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b19bd6bab025415da9d469252d650684'
                        key: {
                            document_key: '55e5ec8ad30d41f69bec0aaa6d8941a2'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1ad645b3597479d9406f7da51c1de5a'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'record'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b1d0f86adf89452e8b50a329b033de59'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'tester'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b1e40c7653ac41e0a6ab0f80e29fd343'
                        key: {
                            document_key: '00813645c08d4684bb3d10dfa1b861d8'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1f13ee7436646ccab0b326d5a6c066f'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'allocated_count'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b23096999d224404a32438c900e622fc'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'test_log'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2388c0644624d39b54c62b5418c864d'
                        key: {
                            document_key: 'c568d40524bf4b92921b89bd587b6c37'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b240a5125acc453482dd7ef7e0eeb646'
                        key: {
                            document_key: '3d49e196933d4062a4d55b84afb5d507'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b25346ab262f4bddb30157480fbaa61f'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2d5c969c76a47658cd11ca2b7b1c308'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'slow_count'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b2ddd4af868a48d1875d26d32d14d767'
                        key: {
                            document_key: 'c0d449bfeb134e41a4ca701d920609b4'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b310c6347f764cf58438d9dd2ee4a27e'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b32486aac02e492aa14da302c0243c46'
                        key: {
                            document_key: 'effdb769a27d40c6b81182f426a6eff0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b349836e1db64f27830d4a7087f4cade'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b36945dcb6ab410bbf30c9229d254487'
                        key: {
                            id: '73fdbbb8de284169a24b3a034bbde468'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b36e3ac114c543fcbfd8e021890ded99'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b3be9b881988474789567f5201b88f27'
                        key: {
                            document_key: '578b9e12621d4076aff9bafb213d7720'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3c81d5fdfaa4054853e123378806faf'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'manual_value_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3d3d72da5e246e887568cce1f8d26b4'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'state'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b41e6bbb8cb0482789afd553e99a9c7c'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b46c9e4748f74c8c8b97a02608cb14ea'
                        key: {
                            id: '0276054b9d16424ea928b1929473d46d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b494c3991f354cdd8ce4382ccf9fb251'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b498818b11a041c2824e49439b03e93d'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4abb95ae6f645b091d08e9ef467cf15'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b4b172326f3a4806827737e9ad9bb15d'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'utilization'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b4e9af6e4f52418589d1dfd2e77e9325'
                        key: {
                            name: 'x_enno_pivot_support_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4fd524657144288b58c8e936a826c67'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'seed_applied'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b50e9728f6084578950e9dceed443719'
                        key: {
                            id: 'a4448bfce0994e99afc0c0b16678cd1f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b522dcfbbd664f9cbcfdcddf56d452a6'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'run_date'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b523bff3945f4699bfdba6d61ef8e4a2'
                        key: {
                            document_key: 'a43775aabf674351aebf5deb8e0157b5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b5274e269b0a458c82939edcab5295e3'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b554e68676b44a54aec0375247e75e59'
                        key: {
                            sys_security_acl: '2cf0f079716345a79b2a1a29748b1618'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b557b2bfd48b464f9cae34fa67c6ef89'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'objective'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b56485162b3d44eba8e9cf0f332c8c5d'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b5e9578a7bb84a5ea5704ea85d21878b'
                        key: {
                            list_id: {
                                id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'run_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b5fe2d9c9c9c431ca7402f1d4fc419d3'
                        key: {
                            sys_security_acl: '5e290efe18834bab892703b2903c6463'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b613f9f1178a4c37af2e84dec2aa1853'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'installed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b6314ed911b34dbb95bc8b0f734cacf4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline_date'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b631aa5f285943ae8a637e231bbfa0b9'
                        key: {
                            sys_ui_form: {
                                id: '9afd6306e4d14507ad0d6de79ab41511'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '55b2aabbc83949e4ae53da46831d770d'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b6abe8ea31394534ad7530abe1eb966d'
                        key: {
                            document_key: '19739532cb9e41348ef0f2a01f0bd841'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b70b2a35cc9a404990009e7298adcdc7'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_value'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'b72fb1d1a87a405883680fce96613aad'
                        key: {
                            table: 'x_enno_pivot_result'
                            short_description: 'PIVOT – Result reason is read-only'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b778cf37310946248b5f6d615b9c8dbe'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'low_volume_expected'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b78cf0d2f33d40599cdb5b1bac7eb83c'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'expected_benefit'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b7a61fbf283b4cc593a50f796084724b'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b7b543b1933e4ffc96ad4b306ff4b10e'
                        key: {
                            document_key: '6dc45eaf30564634b7d8efbcad8eb9ab'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b7ccee28d10b48949de86baffbd0dad0'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7e6e799d51b49a580f6f12384ee629d'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'run_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7e7e717750e414e941ccc7d0d6aa75b'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'utilization'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b7ecd6f46f8e4e3ea68547906b86841c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b825a156d40e4347915cae7112e7e92e'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'status'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b82f93d5cafc42d195c6feb7ca984856'
                        key: {
                            document_key: '2786a7806a454a0aa65f777090f0aa16'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b897ab36f5b64857965bfd33610117c0'
                        key: {
                            document_key: '0276054b9d16424ea928b1929473d46d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8a4c08740b445f88f5e2e89365272eb'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'filter_used'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b8fdcbc1159d452d9372cc660dac9768'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'manual_value'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b92ff3ab34894c13a4dd6f10359b8681'
                        key: {
                            sys_security_acl: '60a69210d9f448f0823f50c4596b1193'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b95e1624b9204682b559bafb04c145a6'
                        key: {
                            sys_security_acl: '6dfba8a3bf13417097a92d3972006121'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b95e332a33bc4aac9ea22803f3eb579c'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'trigger'
                            value: 'weekly'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9dfb1efe06d4b12958e15d71519765e'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'role'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b9e28fe899d24220bf84b18aaa01dfed'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'source'
                            value: 'now_assist'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ba082c79d02041458fe6ccb053bbd189'
                        key: {
                            sys_ui_section: {
                                id: '9893ab8b4c0f4065a1dc669ab2610139'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'KPI filter and baseline change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_filter'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba2768e29b4849249d08a9a2c24703ab'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ba5a917bc5724524842999f35e4acf5a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'over_allocated'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ba7b30a96eb84e20b2947ae49a0aeeeb'
                        key: {
                            id: 'c70babc4779d4c18aac949d7f8629956'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba7f9b0db1f34795b46e32ff9015812a'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ba938971977047f88284bb96bc8f12e6'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'baa583580d124798a187fc0813d46d06'
                        key: {
                            document_key: 'f488618634e8404baaadfc7f62f4bafd'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'baecffa0261e45eea5cba8084820fda6'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            caption: 'Defect'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bafea8e035bb4d1cb7847ccb63284d6f'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            value: 'va'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'bbb4526efde7406dac53056b0238280d'
                        key: {
                            category: 'x_enno_pivot_capability'
                            prefix: 'PVC'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bbbeb17fc55043e38d84cbe7c483225d'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bbcf5b6683914ec6958539955d209734'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'bc4b559c16674d288e911c742d2ebd10'
                        key: {
                            id: 'f06c3bc565ec4e6e82b2c4cba4de290b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bc4de6f4cbb746ec9c24506a178b2088'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'linked_app'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc4fdee917ad4f848e963a8e48a47372'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc747ea63ae940fda65165766093011e'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'date_field'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc89c7ce3c9741058495b6623d5d1025'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'bc98d0fd666444a7aeb311018f0c5fd1'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '8fd36d40c88e44fda87e0d134ddb4e58'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bca612a9dc5b4cb5bccae26578cdf2e3'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'current_value'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bce077fd18ec41c3899274da59967508'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'result'
                            value: 'pass'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bce811a8cb074b25ab7528b4dee44d94'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bd6fb8d0bb3c4132a383dc71ab931e13'
                        key: {
                            document_key: 'ae368f22dd904d4ea3e3fa68c2a04a0a'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bd9b794848884ad5a7f3478246a89b0d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_value'
                            position: '9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bd9eb5d142a241cbbb75ee21dd925453'
                        key: {
                            application_file: '62fdc349d5a0403c8c4f54351b01274a'
                            source_artifact: '4b95afbf928f46e5b1b90f66da64c95d'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bdd61dfaf61c40cca17056f7c6001786'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'value_source'
                            value: 'manual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bde657e1013a4722a20b79e84f0d481a'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bdf7c00ac6df4988bc53d83fa1e81c40'
                        key: {
                            document_key: 'cd4bc206c6bc4238843319ab18c909a5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be326e98a6384253b20fe89db995aced'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            value: 'run'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'be9e8bc5076f4018a77bf1458796d06f'
                        key: {
                            sys_security_acl: 'ed7d876b35f74cbba813c3d522fe7ec0'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'becea799583a4850b6228de6f0bc7063'
                        key: {
                            table: 'x_enno_pivot_business_outcome'
                            short_description: 'PIVOT – Calculated KPI: table required, manual value hidden'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'bee88b8271344638ba5e5fbffaa61b4b'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '9bf9af4da07d4276bf73347e14c3b5ef'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bf06a4e7954c4c51b6bc992ec87e4c5f'
                        key: {
                            list_id: {
                                id: 'b5e117f4ae4d462ba27b610b2d92b5a0'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'overall_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf16711ee2c04db5a1d1a5002587f0fe'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_filter'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf56df94c526432ba3ddc1d2e3972ebb'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'expected_result'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bf89fa30db5c4ad1971f71b8cad96e5b'
                        key: {
                            document_key: '70f532acab9e4593b78a4f29619d5326'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c0045dd686ed424aa0bcc923f0628bcd'
                        key: {
                            document_key: 'c124f1fc40bc4c0884beeb0d62fbd7d0'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c01167a5b4244326a7f6f7a8b220305e'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c01482f7b0bc4ce5bc81a15a4309ad29'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c052e354b09d45e596011ec9b98d8134'
                        key: {
                            document_key: '3d759b3b491a432396a1f4ec88b2d10b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c06ea45e81164a15a686465fe22d3519'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c0b16974bbc3492f9530406878b8430d'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c0d425004f9647eead027e7db6d9b282'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c0db6f75d9654aca9d3a174c91f1715f'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c0fdf0dc90454282a947cae254efd1d4'
                        key: {
                            sys_security_acl: '2cf0f079716345a79b2a1a29748b1618'
                            sys_user_role: {
                                id: 'aa502e01a77446478b412e566f7c8214'
                                key: {
                                    name: 'x_enno_pivot.security_tester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c106c469648a4028b9a21b83ff186621'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'assignment_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c117445de7584a9e8c38a933e317502b'
                        key: {
                            id: '0fd42e31674a44078a15883326e4a96d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c12572952a29443da575de70b49855dd'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c19e0c842c14466b891bc12c2ccb95f2'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c20f3a21fd2244f8b9d131ba9b95c8f0'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_status'
                            value: 'pass'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c28daa33c95e48ff97670a8005481303'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'opened_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c2a6957abdf442c0815244b50b134677'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c2c50f18601e4df2acda2f1774dc77c5'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'kpi_aggregate'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c2ff700be3a74e9da4f608ab3acdb70f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c31c124ec1984e5abc7055bb370a2733'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'suggestion'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c3355c4533714bb29af6672b43c24047'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c34fd27cffcd4906b631bea254cdca67'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c360beb2173e4dc09d286057a920e604'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sequence'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c36d42333ad647a98965dba6498ce795'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c3e3d4cc299643b3a5423572522b4738'
                        key: {
                            document_key: 'bd32c0e0bcbe4c5fb605652c2aa83fb5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c3eb4472fea44daf823f4527f0f18010'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                            value: 'on_target'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c43f2f0a977a481996e275cfe449a4bc'
                        key: {
                            id: '2786a7806a454a0aa65f777090f0aa16'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c469db8764964b89ab1a7cefb38ba83f'
                        key: {
                            name: 'x_enno_pivot.admin'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c47fea106fe143b9a24ca9b477138c09'
                        key: {
                            sys_security_acl: '05688a7c39e940cca3f201d0cd030918'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c4aed787ca7a49bd8364e21fe04bb7ef'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'important_objective'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c4b7487f5d7b45e4bbb0c4e95fbe7d5e'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c4d58ac6a2ef48c5bef54dc6ceec9f07'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4da59f9d215440397e1954f8a3ca06d'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c4f52c992ef24bc2a3cdb144a8887d82'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c50ff6b7870e43fe97e30467ccb3b25f'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c5730a167c0248fd87cfe67cd8822db5'
                        key: {
                            id: '887f4034fa864bf1aa6e0b72aa22750c'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c575499476f64f4b9c01112d0fd0c605'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'important_objective'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c588eeec5d2e4f0b8cbd719bbe3f0e87'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                            value: 'not_measured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c588ffa2b5f042e997fb13c486037aca'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c59e4fd063d84594877c05015c65cf3d'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'last_discovered'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c5a34c3a77c848c3b02b2b9eccf9599d'
                        key: {
                            document_key: 'e0263c79f96e44d0b629fe0805063ca5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c5b8c785a6b640cc88c69ced8ea37d7f'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c5cea1a3a7f942e1b203dbca1de27abd'
                        key: {
                            id: 'f488618634e8404baaadfc7f62f4bafd'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c5d74e4bb77543069a719c0f5893a032'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5fefda8a5464542bb12db6e22744ca0'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'target_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c60f53d0d5bf45189f683ba9103cf635'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'c658df5bb5fa48798d023172980ca1cc'
                        key: {
                            category: 'x_enno_pivot_business_outcome'
                            prefix: 'PVK'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c659e7325a804d499697141fb3bb4204'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c6a6e4ba94a44f5295afd438174a48cc'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c6ad7d1737ee44afbb59c1afccc83408'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'owner'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c6bcac8ee6ce4abe83ec9d6e46f7ca9c'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7301b1ba4094fdaa1d39e6553c3304f'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7343f9e83744dd6aa432b71a038a99e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'inactive_count'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c78109f5b82f4603b0f468cacdc1fa43'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c78dc67609534a85b8fab5aa7e9db7ab'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c7dd1b4d1fb84d989a333ad2c06402f0'
                        key: {
                            document_key: '311d028c547743439115671f30ef2906'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7dee60ad10b411fac7cbe208b3b475a'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'c82b0383b3644132bdbfa8c3fcf3f65e'
                        key: {
                            category: 'x_enno_pivot_opportunity'
                            prefix: 'PVO'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'c84c05b8e0374c56977f35eea1cde371'
                        key: {
                            category: 'x_enno_pivot_security_test_log'
                            prefix: 'PST'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c871c7f6431443f790c8ab36f1682839'
                        key: {
                            document_key: '73fdbbb8de284169a24b3a034bbde468'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8a1e38f1c6540ab85962b820da17576'
                        key: {
                            sys_security_acl: '1a5b0fc90671489fac5352751156e921'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                        key: {
                            name: 'x_enno_pivot_result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'c914ee7faff349f5980ce264585ac6c8'
                        key: {
                            table: 'x_enno_pivot_business_outcome'
                            short_description: 'PIVOT – Sum or average: the field to aggregate is required; hidden for count'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c91d2d54869d4baea93b4de6340d3f84'
                        key: {
                            id: 'e0263c79f96e44d0b629fe0805063ca5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c93f17980e644cb18c856506311067a6'
                        key: {
                            application_file: 'dc56b9fccbff469dbc1a4c38d8d01c8d'
                            source_artifact: '4b95afbf928f46e5b1b90f66da64c95d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c943f7db4e7b4ec19071ae67758c17fd'
                        key: {
                            document_key: '6dc45eaf30564634b7d8efbcad8eb9ab'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c94c81b0e8d3499e8b9647764a0375e0'
                        key: {
                            document_key: '9408d380c54c4ec0b36fc9d04cdb14a6'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'm2m_sp_dependency_js_include'
                        id: 'c98ecb310c2142c383013636ecaa8c39'
                        deleted: true
                        key: {
                            sp_js_include: '84560a97bd294bf4ac9f669705444cf1'
                            sp_dependency: 'daa1773daabd4aa4a8b946497aa4e1ae'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9a0bbff6b34426198a0f4e75c2bcbe7'
                        key: {
                            sys_ui_section: {
                                id: 'cb50c08c10e74c0490783a8aa93c32e8'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Objective'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'objective'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'c9fc64f7213c426082ccda39b306f56a'
                        key: {
                            id: '6de099a2ecff4be39a5d04bf2a2d7a3f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ca2ad72378a342bbad8b6547790f5891'
                        key: {
                            document_key: 'd8e4b2dafbdf4411a732ec3c7f360a47'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ca5cd01aa4bb4ddfbf54592f9456f49f'
                        key: {
                            name: 'x_enno_pivot_result'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca71f0de3dab40698affac27d72d0dbd'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'weight'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca82c806fd3142fda48ec1677f0985ad'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cac1b046364b44a8b5ab5b434e633f35'
                        key: {
                            document_key: '178b8f5ab67f400dac50b8641468b8be'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cad5bf9bbcbb41e5acb5be997da8eb43'
                        key: {
                            list_id: {
                                id: '0d8334e93d19412983871dd305e346de'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'phase'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cad718f931574589af2cb4ebfa4b7228'
                        key: {
                            id: '00813645c08d4684bb3d10dfa1b861d8'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'caedb5917cd449bbbe7981530035bf70'
                        key: {
                            document_key: '717f2131eb544ff084127f8129c83f09'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb0fc55ab41248deb70e604ead3f1188'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb19be56a96746c09b8d0f8815f7ee40'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'priority'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cb25cdec33004f7fb781b8ff3b7405ee'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cb426dcdaba14a339f831c0d0675b2ff'
                        key: {
                            document_key: '4e24048bf6b74a54a9facfdfbcfcca2e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'cb50c08c10e74c0490783a8aa93c32e8'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            caption: 'Objective'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cb5c81d4665241e6a0ff5f997e3af873'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cb753abdb8ab4c47b1661075bfc6e371'
                        key: {
                            document_key: 'aae0c54bb4c54b08903fa0d4574628cd'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cb879c9bb5c146fe90f68fef2588f5a5'
                        key: {
                            sys_security_acl: 'cbba72d582a846469f62e9015b2d187f'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb9ce82826db46c4ae61c85be7b08458'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'effort'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cbabddb84d004634afdee4cf96f72d7c'
                        key: {
                            id: '0bdd02e8ffca41a4aaadd00988014fd5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cbba93a9ca1242e8b3c514f27c0d7391'
                        key: {
                            id: 'e18548362e2f4017843c2ca74bdd2219'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cc5d7315e8f94f6f94a8c6155b018a41'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc78007c873b4b28a59f4ff33a5a355f'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ccafa73c2e504621b15a5c8c28326701'
                        key: {
                            document_key: '29dd04f515344c35a79f0281b5b96dc8'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                        key: {
                            name: 'x_enno_pivot_capability'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cccbbe39f9104820a2cdfbff79ee828b'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ccce1f1dc86f46a8a00536160590c6aa'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target_value'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'cd189af5041b468897b45f9b28bad043'
                        key: {
                            id: '24a37a37011a44168ffe4cdeea7aaf16'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd29705e7c7d455fa3ea3e880d8f346f'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'gap_resolved'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cd3b2298bc934ca090b28667986af726'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdc4addd39564c3dae12c887c183bd96'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cdcd196c463a4c6f8c90bdd7133492e3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'allocated_count'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cdff9f3fff964f9fad38b29e73b91820'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ce053255cae64f0fa8782c34b7024a3d'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'ce47c71ed40e443e8f4f1422b62d6252'
                        key: {
                            sys_ui_form: {
                                id: '880c5aefbd944d0e859436b9c23e8676'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cecfe9c327be489ba1277fb27e261796'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cee7afa213cf42f4901e48b05604c2da'
                        key: {
                            document_key: '3535e491a402448c98395696f98baf67'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cef04bce37b64449a1b1919a33edbbd2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cf09c2ae2d1a4d1281195febf01ba8f3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cf22abaeb71948bbb0a1a89e0d2fe7b6'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cf88bd0991924269b75cd80f1974a3e1'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'direction'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cfac9ce803544142ab5bccb8cafd9700'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd011543130fe4e05a06715caf692402a'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'licensed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd02715dfff2e49539feeb3b64073572f'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd02e2b6688af4318b5b5564146e42950'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd05ecd0283ac4e599a218bdfc615b8bf'
                        key: {
                            id: '34e623d0f39049aebcb27286106e9c9c'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd0b30cdecf8c42338f8b827dcf1a8353'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd10d243e6e97424abaa663e0f960165d'
                        key: {
                            sys_security_acl: '19f5c8daa9284bd794a16bea61e70c40'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd15538e347a14eff995200541c104c16'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_value'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd18f7b18026e43608d0245e3e2a9bc1b'
                        key: {
                            sys_security_acl: 'c003b3135c78455fb0ac48a9d072132e'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd191eb553a0f4c4fbb2e48b159a9d83b'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd19ddd5a063340c8bc7b8ec6f60e8795'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd1a5ced9bd554cfea6e71a0c74429dc4'
                        key: {
                            id: '623b0746fe59423c97438194ebfca793'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd1b267ff9f6f411fad9cb45540807c90'
                        key: {
                            id: 'af747b2fd0ab4c429fa718e3aaf1ac7f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd1c907b21d4a4eab9b19e1a65d53ac68'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'baseline'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd1d104474173449fa932837d0250da81'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'inactive_count'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1e617a92249467c945c873aeaae0609'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                            value: 'next'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd21bfd04a237419981e33cb49e635ccf'
                        key: {
                            sys_ui_section: {
                                id: '760c4e015ceb45999b4ea4b5f246effb'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rejection_reason'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd22f1101b3ab4a7696c5f8cae3641c66'
                        key: {
                            document_key: '830c00187ee04b3a8ca93c7fa272330e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd248f47b99b74beea2e5ba8b2b48f7ff'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd24926dd1790435f800b3ca2e261265f'
                        key: {
                            test_suite: 'fbb6d5e6c6f14957a8109a32a49fff3b'
                            test: 'e7f92d517f12454e9d90616696d60d80'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd2520197232c4809a449468430dd465d'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'check_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd25ba91b76e44a57b098829a692d521d'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'check_name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2728554388c483c832cd306fd5ebc20'
                        key: {
                            document_key: '24a37a37011a44168ffe4cdeea7aaf16'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd28c418a396b4c3fb6a12e40f3e0b37f'
                        key: {
                            document_key: '44375c9fa89743699722b2bb46db32bf'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd2a0f73d45774be5838f5290849a850c'
                        key: {
                            id: 'a2d248a6e6cf438f89f0a684607bb8f2'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2a34bca873a4a76a97d32c14a829a2a'
                        key: {
                            document_key: 'cb1bb29a5892440ab823adffae102b13'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2bbdf45f0c24dcd82f9c8740e949d28'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd2c47f2d483b462baa75234268ac50d8'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'not_measured_count'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2d118765bfc4dacbac6f1a69f00cee1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_value'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2fe18908d294c57aa5f16410b34e9d3'
                        key: {
                            document_key: 'aa2959b5b7ea4a51b0a0257c455c8025'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd3c1599ae7ec408d8bca3d56f8f3c26a'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_aggregate'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd3d0535d19104c7781990b70ed817da2'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd428e13e0c3e4f919a14daa3706b65cd'
                        key: {
                            document_key: 'dc3dbea2d7934fa09ea24a8cc95ecead'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd46008fa55ef4b2786ddcf3a74959b3c'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd499885607694fbb81d8df51f9467009'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd49eced1250a4e2fa7b7a065d9216ab7'
                        key: {
                            document_key: 'c78765c4e89f44dea6a1e3adb5917c48'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd4a8777072ae48a886fef945ae8af6a2'
                        key: {
                            document_key: '04ab25f389cc4a48b21dfaef683027e1'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4d574c290ac48f5bd9c11fbd9d03598'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'channel'
                            value: 'test'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd4dc70a819d54421b9f983630daaaa51'
                        key: {
                            id: '1e9e7d8b93f1487289a066aa9ab42aa3'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd51d62749d7b4f268027751e910e2abc'
                        key: {
                            id: '0e3af6da442d45bca9c4717a6d2eb599'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd545c4db1f5c430fb5e858e3edcf538d'
                        key: {
                            document_key: '4801386de9394dc18bffa9bc33e90dce'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd5616f5765dc4395b50e4d3fe4b480da'
                        key: {
                            document_key: '2bb62b730dd3434ca6ed6dc31dfa7203'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd5baf760c16149538d6079dce550fa07'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd5cebcb0084f4d338c69be8ae2962d24'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'app_scope'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd60d2b9af5ea46e687bcdfd97b3b4911'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'product_family'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd60f9efff31a4cf5afb175260056389c'
                        key: {
                            document_key: 'c61ef18f8f5441e386741b8f72672010'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd6297d80f1f645a3bd446ee6e34b2712'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            caption: 'Measurement'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd68e55848140444bb3403bafa069fe7d'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'entitled_count'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd690e1e5009544bfbab389239d371a4a'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6be355fd0a748bbab3ca133a3c079db'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd6d3b620cb7349999116b084587cfe11'
                        key: {
                            sys_security_acl: '629bb89e79314948adb13a306010213a'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd6e59f533eb84b26b078c856a1deffce'
                        key: {
                            document_key: '8cb35817dfb846aaa89c5746d3125a36'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6f14fda2d8f438284e70cff591a2afa'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd74d359623224f6d9d6cb3c4b8e59df3'
                        key: {
                            document_key: '015b552bd7ca465f90f02b607fc63962'
                            variable: 'e216835dffdf3210f972ffffffffff53'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd7934264ba5847888b9b1546725921d5'
                        key: {
                            sys_security_acl: 'd18acbdc975f47da884e1d8fb19adf84'
                            sys_user_role: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7b3470ded8f45e6b945bdcc286690ea'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd7b69999a22549969d5a8b723eee82f4'
                        key: {
                            document_key: '3a51949faba74959a4cd6cbc24a6f3c5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd7b7d0bb21674d12af2b7517695dfe11'
                        key: {
                            id: '7f2f0270a549469b917621ff4db8c6b6'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd81457ce7bb44fb08d69b69a992506c6'
                        deleted: true
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd8404b1bdca943d99f219fadf14bbb7d'
                        key: {
                            document_key: 'd5f921aa1e1444fc9baf89646f350776'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd848e9c97f2f42409b5da9f3abe1f9f8'
                        key: {
                            sys_security_acl: 'f6ee957f10e7495b9e6cdd6ed635a351'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd855dab861984c1c8824d9d0a8e4a452'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd8905943207341f8978ee62b3a1093d6'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'capability'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd89c970865ea4164a39febcf519941bb'
                        key: {
                            document_key: '3a51949faba74959a4cd6cbc24a6f3c5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'd8c4cc50fe254b92a24d7f4977bf48b5'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9274e99e6ad4f93b77159ac6a3657a0'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd935cf0d332449d6a146de98fefdcccd'
                        key: {
                            id: 'bd32c0e0bcbe4c5fb605652c2aa83fb5'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd94f34b274ec4d14bdff56ffacdab23b'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd99d9fe0c3bc4848b392b5b8f09c9a1c'
                        key: {
                            id: '46ef5739087841a1983a5f714eb1a687'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd9a8e9f318744d37b0af910f2dad23a3'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '09be684ea51f470aa04c589f6abf7abd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd9a9b12d31ab4a00a7e3f132d8578d23'
                        key: {
                            document_key: 'd8f7dc4ca9ea4eb5b07ba4465fd6af13'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd9b2dc91ec384c65acb11b52ca3112ce'
                        key: {
                            document_key: '340d4a9758f84c8ba5024d02333da41b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd9f75bf72ca040adbadb4947882e3e15'
                        key: {
                            document_key: '77bf2da85649497fb1975cea45f1b37b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'da095c7ffded4b908e2b5b15d59f771a'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: '633045eac82b48aa9fdb0eaca40d0d0c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da380e9511e6481283e5235d7c8c242e'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da44f2b1452546c3b774d68df409cbc7'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da8094dd0ff84d9388d606cbdff08e37'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority_reason'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'daba4d6150cd4c14af439fc9f9f3b8dc'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'role'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dacb0a6ee2664659a4737029f33da34a'
                        key: {
                            document_key: 'c1f90ceee5d14d3eaf552e5e04d63e62'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dad3ddb5facb4cb1a0cc3a4050e320dc'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'db2138acca6948abbc4ac66694842244'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db259dfcf8904c0c847504833e379e86'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'utilization'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db3e21ac65f3494991c6698dd42002f3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'improvement_pct'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dbfb0151c9f4427b96025ee604e38c39'
                        key: {
                            document_key: 'c7b09df82ed24d08862df0ca230f25a7'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc3dd6fc6db4409fb36aeef6f9bcf5da'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_threshold_seconds'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'dc56b9fccbff469dbc1a4c38d8d01c8d'
                        key: {
                            endpoint: 'x_enno_pivot_workspace.do'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'dc662595d6484023ad21e9f8207bb3b9'
                        key: {
                            id: '15a8041945294632af10ba77f551951c'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc6a7f3c088a43bbab56b4053b75f39e'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd1ae8c0e29d4583a2cb9b8b480096d2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'timed_test_slowest3'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd1d227261304454b5878d4ff91e82a2'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dd24dda11dd047a39fdfe4532b8095d9'
                        key: {
                            document_key: 'c9ae430f2bb34114a73a303bef2d2ace'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd457f501c7a46848299def8fc8c0653'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd88c7bcdeb64243aab1dfb9ac5e495e'
                        key: {
                            sys_ui_section: {
                                id: '5dd1ffafdb9340e08d66b47cc4ffb58f'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Manual value'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'manual_value_by'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dde5f900787c4622aad213504320f60d'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'duration_seconds'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ddf27b650a0249468b8e79d8f094a828'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'expected_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de2476c6d84d49e6959456345b1a7bf9'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de61f1f7d7094ac0a464470bec483894'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'deb9f41373794b76889e4eb38eddf8e3'
                        key: {
                            document_key: '55e5ec8ad30d41f69bec0aaa6d8941a2'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dee9b7398e7c42e8ba30ad14d7356c39'
                        key: {
                            document_key: '40ff73487fe641b6b3766f095f19c5cc'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'deff7eb99b794d51ad66602f3ebb3a39'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'allocated_count'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'df344073891f4bf6be8c271cbe0c0e38'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df53189ca881411491d9d4e90879d24b'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_threshold_seconds'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df54e61249794bddb75e737991f474d4'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome_status'
                            value: 'improved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df7453063cb24d7ea185e813559ce831'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df7be644f7d848dabafe7803e4d8afb3'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'days_back'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dfcd5de43b41403e941476a22dea9fa1'
                        key: {
                            document_key: 'b1369cb979dc46b38cd9beca4b6f2899'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dfdc8ad2daed40e89cc45806b9020b54'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dff923968efb4d9cb08214598bbe5915'
                        key: {
                            sys_security_acl: 'b3ac89fbee13428cbc6f5a7994649bc7'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e034e3e1405040a28970a9b4310b9f2c'
                        key: {
                            name: 'x_enno_pivot.analyst'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e085da4930674facad593a93d7149e9b'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e0a248b6e71e48c3930c5629f3d1b636'
                        key: {
                            document_key: '06959aea91f3452ea18b098d26391248'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0b9fbfcd82b487fa8f4451d576f319e'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e13d866319ae4905b2368a8c7f1366d6'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'decision_detail'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e159563f594d4a359295081699d5334f'
                        key: {
                            document_key: 'ff6aa015c72d42f7bc159387649c6778'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e1bb1a08c9e04754bf7eb8c23a017c4e'
                        key: {
                            sys_ui_section: {
                                id: 'baecffa0261e45eea5cba8084820fda6'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Defect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e1c40072ca3647648a804bf43cbc3354'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'licensed'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e1d72c88aaad489084f18c5ffb497810'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e20b2a9e51774b9b9fe9cbabb0447222'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                            value: 'not_installed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e21124cfd27d466395345342e25a10ee'
                        key: {
                            document_key: 'e18548362e2f4017843c2ca74bdd2219'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e225dc12857349f7909d1dcb628cf774'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e26197aeb2a94d0fa1ca43fc5e9ff22c'
                        key: {
                            document_key: '4184f0a8c2d84d2f8e9b8d9e595320d1'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e293c1fb982e4c8498e937ac4c0f26d0'
                        key: {
                            sys_ui_section: {
                                id: '52696a400a80455a97a6fc1d07c828c9'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Priority'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e2e1f4ab1ddd429baee62d05146dbf11'
                        key: {
                            id: '4ba4788191594989b75fc739ef27be0a'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2ea6884ab364678bfa87b15e26eb0e6'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'baseline_change_reason'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e340fc08f12a4847bd4b84159b8abaf0'
                        key: {
                            sys_security_acl: '2b7a3f455ae1404895dd4c316a0be418'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e356d452543e4359b798d3f6411a47fe'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                            value: 'subscription'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e3a938ab86504b218f1741c7c9e1a488'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'platform'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e42d13098c074fe48335964bfb90753c'
                        key: {
                            list_id: {
                                id: 'c8f1ea41dbff4a3ea2a307984c962c5e'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'e43ff706df164efc9ce33e8214ea279e'
                        key: {
                            role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                            contains: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e48c60cc2751480bb903419efcbbedf5'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e4c418a6bc004d93afbfe11b1b68e4a4'
                        key: {
                            id: '00fea9c324fa4a3a971941a9cfe80fb0'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4dad63c0cb043c392b642f342b6a699'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'target_value'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4eff1655de142b08fa4e975d7f2727c'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'sys_domain'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e52a913efca6413687e80426d3397f61'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e54b00db6b7c487e883e6c03b6ec0e86'
                        key: {
                            document_key: 'f97c24c456e24fd0b505621319bbe476'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'e551307251894784baeb2aac7c8fce84'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: '47a958c4ba6b4f50a21b7bf595dd0308'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e5756b502ccf46ec9968a701ebaa7260'
                        key: {
                            sys_ui_form: {
                                id: '880c5aefbd944d0e859436b9c23e8676'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e579095076bf418bbb8ca3f76af7f2e5'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e591a5c2a2d146a681424d48e5a50d3d'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'low_volume_expected'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e5992f849d5246f8b368296b511c1f06'
                        key: {
                            document_key: '54e1966a237a472486226b7c2c0d6939'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5b6c86dba0743d99d22883ab1a8d42a'
                        key: {
                            name: 'x_enno_pivot_security_defect'
                            element: 'actual_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e5d20550c13b4611a23b3394f440170c'
                        key: {
                            document_key: '022cc2f260314ef8afb860882b2b4272'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e646d84cf9e448fdac56ecd2abd54122'
                        key: {
                            id: '578b9e12621d4076aff9bafb213d7720'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e6725c4440ae43df8944a8b008598e1c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'value'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'e68e51d1f00246918b0a1dfa1b91c69a'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: 'b699314755b547d2ab937c9b2d9bee3b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e69c7d3838d64a3fadcd0429e63379f6'
                        key: {
                            document_key: '2601896be771458e82e3a4b0e41d883e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e73bf5a5d8124a248844a2cbea92200c'
                        key: {
                            document_key: 'c2bd2a8186c544999ad928fa28c51258'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e76a3302efad4a55a9ec740bdf5a27c7'
                        key: {
                            id: 'effdb769a27d40c6b81182f426a6eff0'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7a664f66f5843d4a2ec0c6dc2c4b461'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e7bb73821d854ec081dad56a01d9f250'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e81587f640a14e4f9770455e5e6b58eb'
                        key: {
                            document_key: 'a012b987fbf84f3e99559e72cc01da14'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e8699e59aced45c997169ca82f8d5fd6'
                        key: {
                            sys_ui_form: {
                                id: '932fd5545ee34303a4e104b524e39ba2'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3c39cb2a0f804c6ca902dd1bbfbabc59'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement filter'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e86d6e5bc8b64c78ae91c6af1220b9df'
                        key: {
                            document_key: 'cd4bc206c6bc4238843319ab18c909a5'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e8999789397d4748a2c785e8ae380ce3'
                        key: {
                            document_key: '16b20825250f4cb2bfb999636602fa54'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e8a5dd856d1f419996bc60f33935ea1f'
                        key: {
                            id: '4934c09cdd60448f9bd4b49708fbd99f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e91983b77dda465dadb2e6e2bbd50fd2'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_aggregate'
                            value: 'count'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e92a35b7c5734197b19a81f8a2fc5b8c'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'suggestion'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e93f1d635d4643369fadc17135f723a7'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e9416380968949aba4d63aa7b9200df6'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e94c769544944442b809d846d20fd98c'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'improvement_pct'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e958d7c4bfc849c3854d80990656310c'
                        key: {
                            sys_ui_section: {
                                id: '55b2aabbc83949e4ae53da46831d770d'
                                key: {
                                    name: 'x_enno_pivot_security_defect'
                                    caption: 'Results'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expected_result'
                            position: '0'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e969b2932a0e4dbca751efc1ecad9479'
                        key: {
                            name: 'x_enno_pivot_capability'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e9aaaebd723b45eeb789a116456c2859'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e9c2ef4c98d541e3a1c902d6bab390a6'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'phase'
                            value: 'now'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ea04e026620d463bbe7de0a24da934f9'
                        key: {
                            id: '7514885695154efe9994185045e461f1'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ea0bc7263b1f4bf2a129daa3043e121a'
                        key: {
                            id: 'f578325ab57e436985380f67321f3b4a'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea0db0b202c444f2b0f8e902dd31c38a'
                        key: {
                            document_key: 'aee5b46cc6a44a28969d3460a0ef690a'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ea1e68b89717451fa29111867ce3b06d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea61a53f7fee4a14a2f282a17d78de86'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'sys_domain'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea730651322b4d188b93aa9b1ce8a954'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'inactive_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea7352d1bfc24c089d8679999e29ac1d'
                        key: {
                            document_key: '9afbdc46017848e38362f1516e8afb77'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ea8d50f31b994222bba8731609dd4a35'
                        key: {
                            document_key: '88596253897241ce90eb78fa9a28354d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea9b85fe92244dc4950f0cb821887610'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'duration_seconds'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'eae78f815b7347f896a681e55420fcd2'
                        key: {
                            name: 'x_enno_pivot_roadmap_item'
                            element: 'opportunity'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'eaf0760516aa4bbf82ff58783f706257'
                        key: {
                            id: '0d1ec79a7d73411aa408c1910b437bd1'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eb141b86312e4e02afdc5625af5a760a'
                        key: {
                            list_id: {
                                id: 'ccafeb6c34d4466ab3d3165272fcf75c'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'not_found'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'eb919680f8ea4149bd31196e0dae4878'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eba1da14128a434ab6b7660a1e47ed5e'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'baseline'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ec1182e18f6e4ce49911410b7547cf71'
                        key: {
                            sys_security_acl: '17d96932a7404fe2a9596a136892ceb4'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ec176e4a9d6240d693a8e2078bde7823'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'period'
                            value: 'yearly'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec585851b64049868c8357846be91d87'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'target_value'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ec5de6eaa43e4218bc23bea98f957901'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'objective'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ec7c659c4c7947879f1d484847098077'
                        key: {
                            sys_ui_section: {
                                id: 'ef6064c403be43adb2f001ea5d0dcd79'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Business outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'eca401c03a354060aa2a64cfde7b61d4'
                        key: {
                            role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                            contains: {
                                id: '6956f4c54234436d86b317b5d18a6db7'
                                key: {
                                    name: 'x_enno_pivot.viewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed135ef066ea4258bfae7124c9ea61cf'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'skill'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed46b3650bab4d4785c501268d9a3848'
                        key: {
                            document_key: '2078959c055541358619e1d71719ebf0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ed7a584f48b84d1e8a30d202cbf2c149'
                        key: {
                            sys_security_acl: 'd097a7094b4e4e0285477d48b14b084e'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed7c424bd2354773959ebcacc63f46da'
                        key: {
                            document_key: '93db3e2e57d24ad5bdcf0a35aca4cc64'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'edc5dbf73e6f4bb88505487118e70ba7'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'role'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edda096574fc4c44af890f9c137a691f'
                        key: {
                            sys_security_acl: '04714fcd411544429bda61c4d3a133c4'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee053fc3cdd740758c546002f4abeb67'
                        key: {
                            document_key: '73fdbbb8de284169a24b3a034bbde468'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee09ded27226499f93c1cca0de193c3d'
                        key: {
                            document_key: '6a12d36bde834973ae27c79d4766226b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee5638d1cfe64533aa36e702ee84bfaa'
                        key: {
                            document_key: '6261c987437e4659b65596324b06c9bd'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee5d1d8eec104118842e8e32832e464d'
                        key: {
                            document_key: '3c13f5a1b5da4d34947ee374445e963e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eec8649cc1bf42ed942451528c381a47'
                        key: {
                            list_id: {
                                id: 'e48c60cc2751480bb903419efcbbedf5'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'important_objective'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ef2449b3d5d742b180ec8d0a3beaf18b'
                        key: {
                            document_key: '623b0746fe59423c97438194ebfca793'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ef6064c403be43adb2f001ea5d0dcd79'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            caption: 'Business outcome'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ef7a9c59e6fb471b9e09875688230404'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'log'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ef7b8a4153584bf9824880e046c101d7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'outcome_status'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'efa568903aed4fdcb5b61b38c331ef57'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sys_domain'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'efa56c7da9414b548a8aeaa07b29f028'
                        key: {
                            document_key: '7718dbc1332f488b85b2197a08812b23'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eff0020771764f83a50d587ccfd95abc'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'target'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'effa42335c7541f49ea03a28635158d3'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'table_name'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f049f8b4e9dc477190d02008f28eb814'
                        key: {
                            document_key: 'c70babc4779d4c18aac949d7f8629956'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0951d5bde654938892df1640fa33068'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measure_table'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f0af60dcf342464f84f11be8c07ec511'
                        key: {
                            sys_security_acl: 'cef961ac9d944f02a24d9a9d1dd507a7'
                            sys_user_role: {
                                id: 'e034e3e1405040a28970a9b4310b9f2c'
                                key: {
                                    name: 'x_enno_pivot.analyst'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f0b4cbd150064c83a6db9b65784cf716'
                        key: {
                            document_key: '40e4198696974eeda1e2eaadbc3b176c'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f0ff655354764bda98dd49dca039db5e'
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f1965478a1584fb7bba81ee99b5c79d8'
                        key: {
                            id: 'c5a209b603754636b967bf54573ddc56'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f1f8f013b02c43188d4fc1d76d03a017'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'overall_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f21991cf5a8a44dbb358fd558ac83d17'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'f26afdeb3db742238f54a0554b88c8a1'
                        key: {
                            test_suite: '754b8660c35a4141a7bc8fdc66d51972'
                            test: 'b3d08358360b478e92cb418c1c131f54'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f29561b5df4b45d580a787315d9b959f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual_value'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f30b7ef4503e45a78b09a2697be35167'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f30e3eaec2f1436383566a59b77242f4'
                        key: {
                            document_key: 'a7061fddacca4c768bbf4efbed882acc'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f3451ca2d58d4986a856460f8f49dcdf'
                        key: {
                            document_key: 'f97c24c456e24fd0b505621319bbe476'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f36db41df5324c2aad6a831b72a843f7'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f36dc3b7e4764d4295aa9f623bbe6b10'
                        key: {
                            document_key: 'ab9d12dab57b4b40b3d0f1a74aac6a95'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f38a86b965d6496daaf8a1fad05d61b0'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'opportunities_created'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f3974a58d27a4b5da40c5e0cc9cded5c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'priority_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f39893781cf348cfa61892e16387580e'
                        key: {
                            document_key: '3d49e196933d4062a4d55b84afb5d507'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f3bfba408382427cbec9e162f9ee8e78'
                        key: {
                            sys_ui_section: {
                                id: '6fb51fcd30af420ab2e53fffefe82133'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'target_value'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f3c435680c064f7b8463966a70ad0654'
                        key: {
                            document_key: 'e0589836335d4502b1e75d7d09e90d97'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3c5f0690bd24ce0856df2181b411bcd'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measure_table'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f3f3b181df2e4a1fbe1347ca659b77e2'
                        key: {
                            sys_ui_section: {
                                id: '8c68cb6bbb904e73b0c8786676a8b79d'
                                key: {
                                    name: 'x_enno_pivot_roadmap_item'
                                    caption: 'Roadmap item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f487ac6e5c494529be1035554388f5f3'
                        key: {
                            document_key: '7f2f0270a549469b917621ff4db8c6b6'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f4b7907193cf469fbb6bf134d28acdda'
                        key: {
                            document_key: 'cdab4df13b02482d898c51a49a421517'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4b7a675864141be8be844a3209efb0f'
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'f4c6876c338c4176ab03ea476632a97b'
                        key: {
                            test_suite: 'd7aab84877134d068a5c36fdc242b5dc'
                            test: 'b4ba2090ccb24871ac632f482a05c14b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4e3850aaf044cdfb6dd200432711bf8'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'status'
                            value: 'below_target'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f4e6de59fe784494973a00b8f871b424'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'source'
                            value: 'plugin'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f4f562ddf5064cc784f78b53c6279b81'
                        key: {
                            document_key: '7448af8df3e14c26b0160735b9c69d58'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f4fbfd71b73844d6b4cd63a6739dce0a'
                        key: {
                            document_key: 'a43775aabf674351aebf5deb8e0157b5'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f500fabff1e146bea9413adeb10d4802'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '57ad26c622684961a809d06ca522dfff'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Timed run test'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f5187fc499c64b04b42c803423804745'
                        key: {
                            document_key: '27cfc7dd11bb454e985ef1353b9948d4'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f541e06b46bd4a289b2d513cd0f12012'
                        key: {
                            document_key: '88596253897241ce90eb78fa9a28354d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f549cabeb36d4e3bbdf1b928e89fbb72'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'kpi_table'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f58c5a83fee24afc8d926c38ada2a2c8'
                        key: {
                            id: 'd8f7dc4ca9ea4eb5b07ba4465fd6af13'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f5c0674202d34374b7ebbb26cb77b149'
                        key: {
                            sys_security_acl: 'bae4a3ecaff44752941f3a075442abbb'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f5fa1043dbdb47cf9db4a51fc7840d4c'
                        key: {
                            ui_policy: {
                                id: 'a58b49ef735f4d71a304e5ab270490bb'
                                key: {
                                    table: 'x_enno_pivot_business_outcome'
                                    short_description: 'PIVOT – Manual KPI: value and date are required, calculation fields hidden'
                                }
                            }
                            field: 'kpi_field'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f61afd998b424278bb1eb578eaf04dd9'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f66d1d4acf134cf2825136763fe39f55'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'direction'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f67cc95bd54348fdbc30ed5db91ebe25'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'installed'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6a070ea8eea4aa4b317efc821354060'
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'not_found'
                            position: '6'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f6ddb577ff164b30846719a176d21a93'
                        key: {
                            application_file: '803bbf23660f4ded8af1797084f82b4d'
                            source_artifact: '4b95afbf928f46e5b1b90f66da64c95d'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'f75db9ca54394e0d8f193bf54a65912f'
                        key: {
                            endpoint: 'x_enno_pivot_plugins.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f77aa21073c546d092acec29b9f3226c'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'full_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f79248faa4684915bc8c1c05d54d6832'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'kpi_field'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7c47f54c5444d01934f4eb5b685c603'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'run_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f7d2ac5b70c34979ad3de4006e1e22b7'
                        key: {
                            id: 'eef241344c164c789fa7fbf8753c0b3e'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'f7df3be510d64fe3bcf6a5c626f80f10'
                        key: {
                            test_suite: 'f57f431d57c142d1a84af623b24d6ae3'
                            test: 'bb62288e75374e1dafcde26ca4c31deb'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f82cce268f0d40e9bae46021a8c83ef2'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'installed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f83067194276423593994c78056ce8c3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd6297d80f1f645a3bd446ee6e34b2712'
                                key: {
                                    name: 'x_enno_pivot_business_outcome'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'current_value'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f86444a7226c4e49843f3c478ba4a830'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'rejection_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f88c076ab63447749c879d85ca27ae21'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'entitled_count'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f898652ace1b46d8b9ab96b8f3521f0e'
                        key: {
                            document_key: '221f3b21efd3497ead66e94dee77543e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f8a59b064fbc4eb093487de7783de54f'
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f8c6fa2b0da24c4092ce7e26708899ce'
                        key: {
                            sys_ui_section: {
                                id: '6c681e552bae4f43a898db7fce627e42'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Measurement'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measure_table'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f91470c3e91b4665b6a8cd57a331b8d1'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f92507cbab134bdfb0433b952880c612'
                        key: {
                            list_id: {
                                id: '2332a944d47b4aad89ef2537eaadadfe'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f9616455bfee48dba95c81619408de00'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'table_name'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f96b10f9c41a436b88996e7cff1f670a'
                        key: {
                            name: 'x_enno_pivot_assessment'
                            element: 'timed_test_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f98a03a273c849fe9c82526537d365ce'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f990e296cccb426c8142d7a74a3d0971'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            caption: 'Outcome result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f99a3145d22f40d79e995808b5bcd7f2'
                        key: {
                            document_key: 'a31fd34d85194f29bbcfa6e207c6c210'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f9a21e6b57814bbda5e32718a4851d26'
                        key: {
                            sys_ui_section: {
                                id: 'f990e296cccb426c8142d7a74a3d0971'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    caption: 'Outcome result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'actual'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f9b7c29bb4da402ca0252cf6f17b7c74'
                        key: {
                            document_key: 'f5a290a2f758462987403c19d3b9d3e2'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f9c01179f2c84e3ca09f8eea8ed0f54e'
                        key: {
                            sys_security_acl: 'b7c13e91afde43b2990f2c55670f50bc'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fa12cdfffae14e29ba09c84a317cec57'
                        key: {
                            sys_ui_section: {
                                id: '46678275426f4072bffcf0b67c787263'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Capability'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'licensed'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa13669838764415b884598875601da3'
                        key: {
                            name: 'x_enno_pivot_business_outcome'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa1b1ee4ca4140278d919bc98176b170'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'not_found'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fa215513dbac469184b411740120c3c5'
                        key: {
                            id: '2c5bc2b7f93348fdb1d7f07dc1eeb85e'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fa41f956a4924fc88811177a08c8ce64'
                        key: {
                            document_key: 'e74952c652c542c3829d82956db7d15c'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fa59bebbac7f486bae9bf2f9b69e20a8'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'tester'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa66de481a8541199f06235275c8309a'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'app_scope'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fa6a5822ad2642719e82f87e9fa8db34'
                        key: {
                            id: 'aa2959b5b7ea4a51b0a0257c455c8025'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fa9ca5263a784327a988cebded673dbf'
                        key: {
                            list_id: {
                                id: '295e2d3db62a46a0ba104345faa2bfa9'
                                key: {
                                    name: 'x_enno_pivot_outcome_result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'outcome_status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'faae4172e9274795a48d6ad5ff657743'
                        key: {
                            sys_security_acl: 'c798928931aa43ee800c3055c0e2166e'
                            sys_user_role: {
                                id: 'c469db8764964b89ab1a7cefb38ba83f'
                                key: {
                                    name: 'x_enno_pivot.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fafed33b835c4627af37ee252e5d96da'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fb85c083e5354fb2a977aa9d9d7dcd39'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fbdae77a671e41d391bddbf96c43f791'
                        key: {
                            document_key: 'e7e8bac1f5734576ad8c996217619bc2'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fbefa02d910c44d9a1bf827ea4bdff9d'
                        key: {
                            sys_ui_section: {
                                id: 'a75ecfbb27f54f0fb4dde7a7183e1815'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Run summary'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scored_count'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc33bf5fe5d64a909acb4eebef05a91d'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'itam'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fc42cc999bd24e62b4228b3307691ed7'
                        key: {
                            document_key: 'f53ad4ac413644d6aaa62b50e02ff4b4'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc641cfb1ddb4a888f276ea7568a4e0a'
                        key: {
                            sys_ui_section: {
                                id: '85441b0a1e0b486cb62474b4f6f458e9'
                                key: {
                                    name: 'x_enno_pivot_security_test_log'
                                    caption: 'Test result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc7a1ba1805f432c89360ad05484ff04'
                        key: {
                            sys_ui_section: {
                                id: '5a8c6a83e3c145c5916a2044d0c6fa69'
                                key: {
                                    name: 'x_enno_pivot_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fc8ec8a821074234b5c36473bdb57526'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fcbd39b99f1547a9a6ce924313d83d4a'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fcd1f14d5d084dba9dccad8143d05f0c'
                        key: {
                            document_key: 'ff6aa015c72d42f7bc159387649c6778'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'fd0ee01bdeaa41a7ba48210042e98337'
                        key: {
                            id: '52188ef787c245c5a946360c370e351e'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fd43055559014d29994e1de178ab1e7d'
                        key: {
                            document_key: '291660c956b546f29a03d3a99dea203f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd8874d7868e4c6680f91a7b5a4036cb'
                        key: {
                            name: 'x_enno_pivot_ai_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd8ecc91c71442ba871506d2682391dd'
                        key: {
                            name: 'x_enno_pivot_result'
                            element: 'measurement_status'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fd97368e64534f80924dd1685d88d117'
                        key: {
                            document_key: 'b06139e2767c4e39b362b4158e1c6c87'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fdfd4e0fd4e54bcbb4f228d71608207b'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '032b4c510fd74b01b1a59a2af5c1a556'
                                key: {
                                    name: 'x_enno_pivot_result'
                                    caption: 'Result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'measurement_status'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fe5b90c82e0848d39d268eb1620ac8f9'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'last_discovered'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fe6caa5948a842a291f0ee6bf09079c5'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'capability'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fe8903841dd04072968b9e5ccbcd036e'
                        key: {
                            document_key: '35d96045286d4770b821e812ccc81a10'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'feb5e2aa35e44069801cdda1ca046fab'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '904abf0012e344ebb2fd4f645b7a7b4a'
                                key: {
                                    name: 'x_enno_pivot_opportunity'
                                    caption: 'Opportunity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fec5b429b9fd479f8296cb56cefc8aa4'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'app_scope'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fec798ce6e4b47fe98b5ee10684e2c16'
                        key: {
                            name: 'x_enno_pivot_outcome_result'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'feff2cfceab2414e8897702792cd1cac'
                        key: {
                            name: 'x_enno_pivot_support_request'
                            element: 'issue_type'
                            value: 'assessment'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff0f2acc7b4443db9dc11be14f197fa5'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff435d17a75044989e642d767fb6193d'
                        key: {
                            name: 'x_enno_pivot_security_test_log'
                            element: 'check_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff4ecafc1f474bffa3eeb278e35e1a0f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '5bd62381046c4b169f9aff0f63d685d5'
                                key: {
                                    name: 'x_enno_pivot_capability'
                                    caption: 'Discovery'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'not_found'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ff63993652ec4abbbe89ca439ec5d57c'
                        key: {
                            name: 'x_enno_pivot_capability'
                            element: 'product_family'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff944aab353149b89b519839d5f24b74'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ffb42b41bc7146689fb32a9ae5dec48c'
                        key: {
                            name: 'x_enno_pivot_opportunity'
                            element: 'type'
                            value: 'shelfware'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
