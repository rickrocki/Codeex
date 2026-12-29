.class final Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/KeychainModule;->getAllGenericPasswordServices(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.oblador.keychain.KeychainModule$getAllGenericPasswordServices$1"
    f = "KeychainModule.kt"
    l = {
        0x33d
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/KeychainModule;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/Promise;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/KeychainModule;",
            "Lcom/facebook/react/bridge/Promise;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance p1, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    invoke-direct {p1, v0, p0, p2}, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 8
    .line 9
    .line 10
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget p1, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->label:I

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    if-ne p1, v0, :cond_0

    .line 11
    .line 12
    iget-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$2:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p1, Lcom/oblador/keychain/KeychainModule;

    .line 15
    .line 16
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$1:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 19
    .line 20
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$0:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast p0, Lhu1;

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 26
    .line 27
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    return-object v1

    .line 31
    :cond_1
    iget-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 32
    .line 33
    invoke-static {p1}, Lcom/oblador/keychain/KeychainModule;->access$getMutex$p(Lcom/oblador/keychain/KeychainModule;)Lhu1;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    iget-object v2, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 38
    .line 39
    iget-object v3, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 40
    .line 41
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$0:Ljava/lang/Object;

    .line 42
    .line 43
    iput-object v2, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$1:Ljava/lang/Object;

    .line 44
    .line 45
    iput-object v3, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->L$2:Ljava/lang/Object;

    .line 46
    .line 47
    iput v0, p0, Lcom/oblador/keychain/KeychainModule$getAllGenericPasswordServices$1;->label:I

    .line 48
    .line 49
    invoke-interface {p1, p0}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    sget-object v0, Lq70;->W:Lq70;

    .line 54
    .line 55
    if-ne p0, v0, :cond_2

    .line 56
    .line 57
    return-object v0

    .line 58
    :cond_2
    move-object p0, p1

    .line 59
    move-object v0, v2

    .line 60
    move-object p1, v3

    .line 61
    :goto_0
    :try_start_0
    invoke-static {p1}, Lcom/oblador/keychain/KeychainModule;->access$getPrefsStorage$p(Lcom/oblador/keychain/KeychainModule;)Lcom/oblador/keychain/PrefsStorageBase;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    invoke-interface {p1}, Lcom/oblador/keychain/PrefsStorageBase;->getAllServices()Ljava/util/Set;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-static {p1}, Lcom/facebook/react/bridge/Arguments;->makeNativeArray(Ljava/util/List;)Lcom/facebook/react/bridge/WritableNativeArray;

    .line 74
    .line 75
    .line 76
    move-result-object p1

    .line 77
    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 78
    .line 79
    .line 80
    goto :goto_1

    .line 81
    :catchall_0
    move-exception p1

    .line 82
    :try_start_1
    const-string v2, "E_STORAGE_ACCESS_ERROR"

    .line 83
    .line 84
    invoke-interface {v0, v2, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 85
    .line 86
    .line 87
    :goto_1
    invoke-interface {p0, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    sget-object p0, Ln13;->a:Ln13;

    .line 91
    .line 92
    return-object p0

    .line 93
    :catchall_1
    move-exception p1

    .line 94
    invoke-interface {p0, v1}, Lhu1;->b(Ljava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    throw p1
.end method
