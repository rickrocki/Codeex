.class public final Lorg/asyncstorage/AsyncStorageModule;
.super Lorg/asyncstorage/NativeAsyncStorageSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation runtime Lcom/facebook/react/module/annotations/ReactModule;
    name = "RNAsyncStorage"
.end annotation


# static fields
.field public static final Companion:Lnb;

.field public static final NAME:Ljava/lang/String; = "RNAsyncStorage"


# instance fields
.field private final legacyStorage:Lqk1;

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lnb;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lorg/asyncstorage/AsyncStorageModule;->Companion:Lnb;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lorg/asyncstorage/NativeAsyncStorageSpec;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    new-instance v0, Lqk1;

    .line 10
    .line 11
    invoke-direct {v0, p1}, Lqk1;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 12
    .line 13
    .line 14
    iput-object v0, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public clearStorage(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    invoke-static {p0, p1}, Lsp2;->a(Landroid/content/Context;Ljava/lang/String;)La92;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    iget-object p1, p0, La92;->b:Ln60;

    .line 16
    .line 17
    new-instance v0, Ly82;

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    const/4 v2, 0x1

    .line 21
    invoke-direct {v0, p0, p2, v1, v2}, Ly82;-><init>(La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 22
    .line 23
    .line 24
    invoke-static {p1, p2, v0}, Lhi3;->b(Ln60;Lcom/facebook/react/bridge/Promise;Lkotlin/jvm/functions/Function1;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public getKeys(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    invoke-static {p0, p1}, Lsp2;->a(Landroid/content/Context;Ljava/lang/String;)La92;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    iget-object p1, p0, La92;->b:Ln60;

    .line 16
    .line 17
    new-instance v0, Ly82;

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    const/4 v2, 0x0

    .line 21
    invoke-direct {v0, p0, p2, v1, v2}, Ly82;-><init>(La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 22
    .line 23
    .line 24
    invoke-static {p1, p2, v0}, Lhi3;->b(Ln60;Lcom/facebook/react/bridge/Promise;Lkotlin/jvm/functions/Function1;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "RNAsyncStorage"

    .line 2
    .line 3
    return-object p0
.end method

.method public getValues(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 11
    .line 12
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    invoke-static {p0, p1}, Lsp2;->a(Landroid/content/Context;Ljava/lang/String;)La92;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    iget-object p0, v2, La92;->b:Ln60;

    .line 19
    .line 20
    new-instance v0, Lz82;

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    const/4 v5, 0x0

    .line 24
    move-object v1, p2

    .line 25
    move-object v3, p3

    .line 26
    invoke-direct/range {v0 .. v5}, Lz82;-><init>(Lcom/facebook/react/bridge/ReadableArray;La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 27
    .line 28
    .line 29
    invoke-static {p0, v3, v0}, Lhi3;->b(Ln60;Lcom/facebook/react/bridge/Promise;Lkotlin/jvm/functions/Function1;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public legacy_clear(Lcom/facebook/react/bridge/Promise;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    new-instance v0, Lrk1;

    .line 10
    .line 11
    invoke-direct {v0, p1}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 12
    .line 13
    .line 14
    new-instance v1, Lok1;

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-direct {v1, p0, p1, v3, v2}, Lok1;-><init>(Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x2

    .line 22
    invoke-static {p0, v0, v3, v1, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public legacy_getAllKeys(Lcom/facebook/react/bridge/Promise;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    new-instance v0, Lrk1;

    .line 10
    .line 11
    invoke-direct {v0, p1}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 12
    .line 13
    .line 14
    new-instance v1, Lok1;

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-direct {v1, p0, p1, v3, v2}, Lok1;-><init>(Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x2

    .line 22
    invoke-static {p0, v0, v3, v1, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public legacy_multiGet(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v1, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lrk1;

    .line 13
    .line 14
    invoke-direct {p0, p2}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    new-instance v0, Lpk1;

    .line 18
    .line 19
    const/4 v5, 0x0

    .line 20
    const/4 v4, 0x0

    .line 21
    move-object v2, p1

    .line 22
    move-object v3, p2

    .line 23
    invoke-direct/range {v0 .. v5}, Lpk1;-><init>(Lqk1;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x2

    .line 27
    invoke-static {v1, p0, v4, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public legacy_multiMerge(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v2, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 8
    .line 9
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lrk1;

    .line 13
    .line 14
    invoke-direct {p0, p2}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    new-instance v0, Lpk1;

    .line 18
    .line 19
    const/4 v5, 0x1

    .line 20
    const/4 v4, 0x0

    .line 21
    move-object v1, p1

    .line 22
    move-object v3, p2

    .line 23
    invoke-direct/range {v0 .. v5}, Lpk1;-><init>(Lcom/facebook/react/bridge/ReadableArray;Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x2

    .line 27
    invoke-static {v2, p0, v4, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public legacy_multiRemove(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v1, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lrk1;

    .line 13
    .line 14
    invoke-direct {p0, p2}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    new-instance v0, Lpk1;

    .line 18
    .line 19
    const/4 v5, 0x2

    .line 20
    const/4 v4, 0x0

    .line 21
    move-object v2, p1

    .line 22
    move-object v3, p2

    .line 23
    invoke-direct/range {v0 .. v5}, Lpk1;-><init>(Lqk1;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x2

    .line 27
    invoke-static {v1, p0, v4, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public legacy_multiSet(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v2, p0, Lorg/asyncstorage/AsyncStorageModule;->legacyStorage:Lqk1;

    .line 8
    .line 9
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lrk1;

    .line 13
    .line 14
    invoke-direct {p0, p2}, Lrk1;-><init>(Lcom/facebook/react/bridge/Promise;)V

    .line 15
    .line 16
    .line 17
    new-instance v0, Lpk1;

    .line 18
    .line 19
    const/4 v5, 0x3

    .line 20
    const/4 v4, 0x0

    .line 21
    move-object v1, p1

    .line 22
    move-object v3, p2

    .line 23
    invoke-direct/range {v0 .. v5}, Lpk1;-><init>(Lcom/facebook/react/bridge/ReadableArray;Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x2

    .line 27
    invoke-static {v2, p0, v4, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public removeValues(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 11
    .line 12
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    invoke-static {p0, p1}, Lsp2;->a(Landroid/content/Context;Ljava/lang/String;)La92;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    iget-object p1, p0, La92;->b:Ln60;

    .line 19
    .line 20
    new-instance v0, Lz82;

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    invoke-direct {v0, p0, p2, p3, v1}, Lz82;-><init>(La92;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 24
    .line 25
    .line 26
    invoke-static {p1, p3, v0}, Lhi3;->b(Ln60;Lcom/facebook/react/bridge/Promise;Lkotlin/jvm/functions/Function1;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public setValues(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lsp2;->a:Ljava/util/concurrent/ConcurrentHashMap;

    .line 11
    .line 12
    iget-object p0, p0, Lorg/asyncstorage/AsyncStorageModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    invoke-static {p0, p1}, Lsp2;->a(Landroid/content/Context;Ljava/lang/String;)La92;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    iget-object p0, v2, La92;->b:Ln60;

    .line 19
    .line 20
    new-instance v0, Lz82;

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    const/4 v5, 0x2

    .line 24
    move-object v1, p2

    .line 25
    move-object v3, p3

    .line 26
    invoke-direct/range {v0 .. v5}, Lz82;-><init>(Lcom/facebook/react/bridge/ReadableArray;La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 27
    .line 28
    .line 29
    invoke-static {p0, v3, v0}, Lhi3;->b(Ln60;Lcom/facebook/react/bridge/Promise;Lkotlin/jvm/functions/Function1;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method
