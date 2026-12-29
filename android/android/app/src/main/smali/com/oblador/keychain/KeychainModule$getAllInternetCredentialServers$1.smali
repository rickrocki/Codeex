.class final Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/KeychainModule;->getAllInternetCredentialServers(Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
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
    c = "com.oblador.keychain.KeychainModule$getAllInternetCredentialServers$1"
    f = "KeychainModule.kt"
    l = {
        0x33d
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $options:Lcom/facebook/react/bridge/ReadableMap;

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field L$0:Ljava/lang/Object;

.field L$1:Ljava/lang/Object;

.field L$2:Ljava/lang/Object;

.field L$3:Ljava/lang/Object;

.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/KeychainModule;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/KeychainModule;",
            "Lcom/facebook/react/bridge/ReadableMap;",
            "Lcom/facebook/react/bridge/Promise;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2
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
    new-instance p1, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 4
    .line 5
    iget-object v1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    invoke-direct {p1, v0, v1, p0, p2}, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;-><init>(Lcom/oblador/keychain/KeychainModule;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    const-string v0, "includeLegacy"

    .line 2
    .line 3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 4
    .line 5
    .line 6
    iget p1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->label:I

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    if-ne p1, v1, :cond_0

    .line 13
    .line 14
    iget-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$3:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p1, Lcom/facebook/react/bridge/Promise;

    .line 17
    .line 18
    iget-object v3, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$2:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v3, Lcom/oblador/keychain/KeychainModule;

    .line 21
    .line 22
    iget-object v4, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$1:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v4, Lcom/facebook/react/bridge/ReadableMap;

    .line 25
    .line 26
    iget-object p0, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$0:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Lhu1;

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 32
    .line 33
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-object v2

    .line 37
    :cond_1
    iget-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 38
    .line 39
    invoke-static {p1}, Lcom/oblador/keychain/KeychainModule;->access$getMutex$p(Lcom/oblador/keychain/KeychainModule;)Lhu1;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    iget-object v4, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$options:Lcom/facebook/react/bridge/ReadableMap;

    .line 44
    .line 45
    iget-object v3, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->this$0:Lcom/oblador/keychain/KeychainModule;

    .line 46
    .line 47
    iget-object v5, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 48
    .line 49
    iput-object p1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$0:Ljava/lang/Object;

    .line 50
    .line 51
    iput-object v4, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$1:Ljava/lang/Object;

    .line 52
    .line 53
    iput-object v3, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$2:Ljava/lang/Object;

    .line 54
    .line 55
    iput-object v5, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->L$3:Ljava/lang/Object;

    .line 56
    .line 57
    iput v1, p0, Lcom/oblador/keychain/KeychainModule$getAllInternetCredentialServers$1;->label:I

    .line 58
    .line 59
    invoke-interface {p1, p0}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    sget-object v6, Lq70;->W:Lq70;

    .line 64
    .line 65
    if-ne p0, v6, :cond_2

    .line 66
    .line 67
    return-object v6

    .line 68
    :cond_2
    move-object p0, p1

    .line 69
    move-object p1, v5

    .line 70
    :goto_0
    if-eqz v4, :cond_3

    .line 71
    .line 72
    :try_start_0
    invoke-interface {v4, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-ne v5, v1, :cond_3

    .line 77
    .line 78
    invoke-interface {v4, v0}, Lcom/facebook/react/bridge/ReadableMap;->isNull(Ljava/lang/String;)Z

    .line 79
    .line 80
    .line 81
    move-result v5

    .line 82
    if-nez v5, :cond_3

    .line 83
    .line 84
    invoke-interface {v4, v0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-nez v0, :cond_4

    .line 89
    .line 90
    :cond_3
    const/4 v1, 0x0

    .line 91
    :cond_4
    invoke-static {v3}, Lcom/oblador/keychain/KeychainModule;->access$getPrefsStorage$p(Lcom/oblador/keychain/KeychainModule;)Lcom/oblador/keychain/PrefsStorageBase;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    invoke-interface {v0, v1}, Lcom/oblador/keychain/PrefsStorageBase;->getInternetServers(Z)Ljava/util/Set;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-static {v0}, Lcom/facebook/react/bridge/Arguments;->makeNativeArray(Ljava/util/List;)Lcom/facebook/react/bridge/WritableNativeArray;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 108
    .line 109
    .line 110
    goto :goto_1

    .line 111
    :catchall_0
    move-exception v0

    .line 112
    :try_start_1
    const-string v1, "E_STORAGE_ACCESS_ERROR"

    .line 113
    .line 114
    invoke-interface {p1, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 115
    .line 116
    .line 117
    :goto_1
    invoke-interface {p0, v2}, Lhu1;->b(Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    sget-object p0, Ln13;->a:Ln13;

    .line 121
    .line 122
    return-object p0

    .line 123
    :catchall_1
    move-exception p1

    .line 124
    invoke-interface {p0, v2}, Lhu1;->b(Ljava/lang/Object;)V

    .line 125
    .line 126
    .line 127
    throw p1
.end method
