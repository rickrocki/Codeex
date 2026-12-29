.class public final Lv62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/core/Promise;

    .line 5
    .line 6
    invoke-direct {v0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lmn;

    .line 10
    .line 11
    const/16 v2, 0xe

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    invoke-direct {v1, p1, v0, v3, v2}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 15
    .line 16
    .line 17
    const/4 p1, 0x3

    .line 18
    invoke-static {p0, v3, v3, v1, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 19
    .line 20
    .line 21
    return-object v0
.end method

.method public static synthetic b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;
    .locals 1

    .line 1
    invoke-static {}, Lcom/margelo/nitro/core/Promise;->access$getDefaultScope$cp()Lp70;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-static {v0, p1}, Lv62;->a(Lp70;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method
