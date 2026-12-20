import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GameModel = runtime.Types.Result.DefaultSelection<Prisma.$GamePayload>;
export type AggregateGame = {
    _count: GameCountAggregateOutputType | null;
    _avg: GameAvgAggregateOutputType | null;
    _sum: GameSumAggregateOutputType | null;
    _min: GameMinAggregateOutputType | null;
    _max: GameMaxAggregateOutputType | null;
};
export type GameAvgAggregateOutputType = {
    id: number | null;
    apiId: number | null;
};
export type GameSumAggregateOutputType = {
    id: number | null;
    apiId: number | null;
};
export type GameMinAggregateOutputType = {
    id: number | null;
    apiId: number | null;
};
export type GameMaxAggregateOutputType = {
    id: number | null;
    apiId: number | null;
};
export type GameCountAggregateOutputType = {
    id: number;
    apiId: number;
    _all: number;
};
export type GameAvgAggregateInputType = {
    id?: true;
    apiId?: true;
};
export type GameSumAggregateInputType = {
    id?: true;
    apiId?: true;
};
export type GameMinAggregateInputType = {
    id?: true;
    apiId?: true;
};
export type GameMaxAggregateInputType = {
    id?: true;
    apiId?: true;
};
export type GameCountAggregateInputType = {
    id?: true;
    apiId?: true;
    _all?: true;
};
export type GameAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithRelationInput | Prisma.GameOrderByWithRelationInput[];
    cursor?: Prisma.GameWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GameCountAggregateInputType;
    _avg?: GameAvgAggregateInputType;
    _sum?: GameSumAggregateInputType;
    _min?: GameMinAggregateInputType;
    _max?: GameMaxAggregateInputType;
};
export type GetGameAggregateType<T extends GameAggregateArgs> = {
    [P in keyof T & keyof AggregateGame]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGame[P]> : Prisma.GetScalarType<T[P], AggregateGame[P]>;
};
export type GameGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithAggregationInput | Prisma.GameOrderByWithAggregationInput[];
    by: Prisma.GameScalarFieldEnum[] | Prisma.GameScalarFieldEnum;
    having?: Prisma.GameScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GameCountAggregateInputType | true;
    _avg?: GameAvgAggregateInputType;
    _sum?: GameSumAggregateInputType;
    _min?: GameMinAggregateInputType;
    _max?: GameMaxAggregateInputType;
};
export type GameGroupByOutputType = {
    id: number;
    apiId: number;
    _count: GameCountAggregateOutputType | null;
    _avg: GameAvgAggregateOutputType | null;
    _sum: GameSumAggregateOutputType | null;
    _min: GameMinAggregateOutputType | null;
    _max: GameMaxAggregateOutputType | null;
};
export type GetGameGroupByPayload<T extends GameGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GameGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GameGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GameGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GameGroupByOutputType[P]>;
}>>;
export type GameWhereInput = {
    AND?: Prisma.GameWhereInput | Prisma.GameWhereInput[];
    OR?: Prisma.GameWhereInput[];
    NOT?: Prisma.GameWhereInput | Prisma.GameWhereInput[];
    id?: Prisma.IntFilter<"Game"> | number;
    apiId?: Prisma.IntFilter<"Game"> | number;
    reviews?: Prisma.ReviewListRelationFilter;
};
export type GameOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
    reviews?: Prisma.ReviewOrderByRelationAggregateInput;
};
export type GameWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    apiId?: number;
    AND?: Prisma.GameWhereInput | Prisma.GameWhereInput[];
    OR?: Prisma.GameWhereInput[];
    NOT?: Prisma.GameWhereInput | Prisma.GameWhereInput[];
    reviews?: Prisma.ReviewListRelationFilter;
}, "id" | "apiId">;
export type GameOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
    _count?: Prisma.GameCountOrderByAggregateInput;
    _avg?: Prisma.GameAvgOrderByAggregateInput;
    _max?: Prisma.GameMaxOrderByAggregateInput;
    _min?: Prisma.GameMinOrderByAggregateInput;
    _sum?: Prisma.GameSumOrderByAggregateInput;
};
export type GameScalarWhereWithAggregatesInput = {
    AND?: Prisma.GameScalarWhereWithAggregatesInput | Prisma.GameScalarWhereWithAggregatesInput[];
    OR?: Prisma.GameScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GameScalarWhereWithAggregatesInput | Prisma.GameScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Game"> | number;
    apiId?: Prisma.IntWithAggregatesFilter<"Game"> | number;
};
export type GameCreateInput = {
    apiId: number;
    reviews?: Prisma.ReviewCreateNestedManyWithoutGameInput;
};
export type GameUncheckedCreateInput = {
    id?: number;
    apiId: number;
    reviews?: Prisma.ReviewUncheckedCreateNestedManyWithoutGameInput;
};
export type GameUpdateInput = {
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
    reviews?: Prisma.ReviewUpdateManyWithoutGameNestedInput;
};
export type GameUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
    reviews?: Prisma.ReviewUncheckedUpdateManyWithoutGameNestedInput;
};
export type GameCreateManyInput = {
    id?: number;
    apiId: number;
};
export type GameUpdateManyMutationInput = {
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type GameUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type GameScalarRelationFilter = {
    is?: Prisma.GameWhereInput;
    isNot?: Prisma.GameWhereInput;
};
export type GameCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
};
export type GameAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
};
export type GameMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
};
export type GameMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
};
export type GameSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    apiId?: Prisma.SortOrder;
};
export type GameCreateNestedOneWithoutReviewsInput = {
    create?: Prisma.XOR<Prisma.GameCreateWithoutReviewsInput, Prisma.GameUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.GameCreateOrConnectWithoutReviewsInput;
    connect?: Prisma.GameWhereUniqueInput;
};
export type GameUpdateOneRequiredWithoutReviewsNestedInput = {
    create?: Prisma.XOR<Prisma.GameCreateWithoutReviewsInput, Prisma.GameUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.GameCreateOrConnectWithoutReviewsInput;
    upsert?: Prisma.GameUpsertWithoutReviewsInput;
    connect?: Prisma.GameWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GameUpdateToOneWithWhereWithoutReviewsInput, Prisma.GameUpdateWithoutReviewsInput>, Prisma.GameUncheckedUpdateWithoutReviewsInput>;
};
export type GameCreateWithoutReviewsInput = {
    apiId: number;
};
export type GameUncheckedCreateWithoutReviewsInput = {
    id?: number;
    apiId: number;
};
export type GameCreateOrConnectWithoutReviewsInput = {
    where: Prisma.GameWhereUniqueInput;
    create: Prisma.XOR<Prisma.GameCreateWithoutReviewsInput, Prisma.GameUncheckedCreateWithoutReviewsInput>;
};
export type GameUpsertWithoutReviewsInput = {
    update: Prisma.XOR<Prisma.GameUpdateWithoutReviewsInput, Prisma.GameUncheckedUpdateWithoutReviewsInput>;
    create: Prisma.XOR<Prisma.GameCreateWithoutReviewsInput, Prisma.GameUncheckedCreateWithoutReviewsInput>;
    where?: Prisma.GameWhereInput;
};
export type GameUpdateToOneWithWhereWithoutReviewsInput = {
    where?: Prisma.GameWhereInput;
    data: Prisma.XOR<Prisma.GameUpdateWithoutReviewsInput, Prisma.GameUncheckedUpdateWithoutReviewsInput>;
};
export type GameUpdateWithoutReviewsInput = {
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type GameUncheckedUpdateWithoutReviewsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    apiId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type GameCountOutputType = {
    reviews: number;
};
export type GameCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reviews?: boolean | GameCountOutputTypeCountReviewsArgs;
};
export type GameCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameCountOutputTypeSelect<ExtArgs> | null;
};
export type GameCountOutputTypeCountReviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReviewWhereInput;
};
export type GameSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    apiId?: boolean;
    reviews?: boolean | Prisma.Game$reviewsArgs<ExtArgs>;
    _count?: boolean | Prisma.GameCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["game"]>;
export type GameSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    apiId?: boolean;
}, ExtArgs["result"]["game"]>;
export type GameSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    apiId?: boolean;
}, ExtArgs["result"]["game"]>;
export type GameSelectScalar = {
    id?: boolean;
    apiId?: boolean;
};
export type GameOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "apiId", ExtArgs["result"]["game"]>;
export type GameInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reviews?: boolean | Prisma.Game$reviewsArgs<ExtArgs>;
    _count?: boolean | Prisma.GameCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GameIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type GameIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $GamePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Game";
    objects: {
        reviews: Prisma.$ReviewPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        apiId: number;
    }, ExtArgs["result"]["game"]>;
    composites: {};
};
export type GameGetPayload<S extends boolean | null | undefined | GameDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GamePayload, S>;
export type GameCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GameFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GameCountAggregateInputType | true;
};
export interface GameDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Game'];
        meta: {
            name: 'Game';
        };
    };
    findUnique<T extends GameFindUniqueArgs>(args: Prisma.SelectSubset<T, GameFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GameFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GameFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GameFindFirstArgs>(args?: Prisma.SelectSubset<T, GameFindFirstArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GameFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GameFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GameFindManyArgs>(args?: Prisma.SelectSubset<T, GameFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GameCreateArgs>(args: Prisma.SelectSubset<T, GameCreateArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GameCreateManyArgs>(args?: Prisma.SelectSubset<T, GameCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GameCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GameCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GameDeleteArgs>(args: Prisma.SelectSubset<T, GameDeleteArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GameUpdateArgs>(args: Prisma.SelectSubset<T, GameUpdateArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GameDeleteManyArgs>(args?: Prisma.SelectSubset<T, GameDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GameUpdateManyArgs>(args: Prisma.SelectSubset<T, GameUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GameUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GameUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GameUpsertArgs>(args: Prisma.SelectSubset<T, GameUpsertArgs<ExtArgs>>): Prisma.Prisma__GameClient<runtime.Types.Result.GetResult<Prisma.$GamePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GameCountArgs>(args?: Prisma.Subset<T, GameCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GameCountAggregateOutputType> : number>;
    aggregate<T extends GameAggregateArgs>(args: Prisma.Subset<T, GameAggregateArgs>): Prisma.PrismaPromise<GetGameAggregateType<T>>;
    groupBy<T extends GameGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GameGroupByArgs['orderBy'];
    } : {
        orderBy?: GameGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GameGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGameGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GameFieldRefs;
}
export interface Prisma__GameClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    reviews<T extends Prisma.Game$reviewsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Game$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GameFieldRefs {
    readonly id: Prisma.FieldRef<"Game", 'Int'>;
    readonly apiId: Prisma.FieldRef<"Game", 'Int'>;
}
export type GameFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where: Prisma.GameWhereUniqueInput;
};
export type GameFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where: Prisma.GameWhereUniqueInput;
};
export type GameFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithRelationInput | Prisma.GameOrderByWithRelationInput[];
    cursor?: Prisma.GameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GameScalarFieldEnum | Prisma.GameScalarFieldEnum[];
};
export type GameFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithRelationInput | Prisma.GameOrderByWithRelationInput[];
    cursor?: Prisma.GameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GameScalarFieldEnum | Prisma.GameScalarFieldEnum[];
};
export type GameFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where?: Prisma.GameWhereInput;
    orderBy?: Prisma.GameOrderByWithRelationInput | Prisma.GameOrderByWithRelationInput[];
    cursor?: Prisma.GameWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GameScalarFieldEnum | Prisma.GameScalarFieldEnum[];
};
export type GameCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GameCreateInput, Prisma.GameUncheckedCreateInput>;
};
export type GameCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GameCreateManyInput | Prisma.GameCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GameCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    data: Prisma.GameCreateManyInput | Prisma.GameCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GameUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GameUpdateInput, Prisma.GameUncheckedUpdateInput>;
    where: Prisma.GameWhereUniqueInput;
};
export type GameUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GameUpdateManyMutationInput, Prisma.GameUncheckedUpdateManyInput>;
    where?: Prisma.GameWhereInput;
    limit?: number;
};
export type GameUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GameUpdateManyMutationInput, Prisma.GameUncheckedUpdateManyInput>;
    where?: Prisma.GameWhereInput;
    limit?: number;
};
export type GameUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where: Prisma.GameWhereUniqueInput;
    create: Prisma.XOR<Prisma.GameCreateInput, Prisma.GameUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GameUpdateInput, Prisma.GameUncheckedUpdateInput>;
};
export type GameDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
    where: Prisma.GameWhereUniqueInput;
};
export type GameDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GameWhereInput;
    limit?: number;
};
export type Game$reviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReviewSelect<ExtArgs> | null;
    omit?: Prisma.ReviewOmit<ExtArgs> | null;
    include?: Prisma.ReviewInclude<ExtArgs> | null;
    where?: Prisma.ReviewWhereInput;
    orderBy?: Prisma.ReviewOrderByWithRelationInput | Prisma.ReviewOrderByWithRelationInput[];
    cursor?: Prisma.ReviewWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReviewScalarFieldEnum | Prisma.ReviewScalarFieldEnum[];
};
export type GameDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GameSelect<ExtArgs> | null;
    omit?: Prisma.GameOmit<ExtArgs> | null;
    include?: Prisma.GameInclude<ExtArgs> | null;
};
