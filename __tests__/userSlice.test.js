const reducer=require('../src/store/userSlice').default; const {fetchSuccess,removeLocal}=require('../src/store/userSlice');
test('stores and removes users',()=>{let s=reducer(undefined,{type:'init'});s=reducer(s,fetchSuccess({items:[{userId:'1'}],total:1}));expect(s.items).toHaveLength(1);s=reducer(s,removeLocal('1'));expect(s.items).toHaveLength(0)});
