.class final Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/DataStorePrefsStorage;->removeEntry(Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function1;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.oblador.keychain.DataStorePrefsStorage$removeEntry$1"
    f = "DataStorePrefsStorage.kt"
    l = {
        0x40
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $keyForCipherStorage:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $keyForPassword:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $keyForUsername:Ld42;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ld42;"
        }
    .end annotation
.end field

.field final synthetic $service:Ljava/lang/String;

.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/DataStorePrefsStorage;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/DataStorePrefsStorage;Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/DataStorePrefsStorage;",
            "Ld42;",
            "Ld42;",
            "Ld42;",
            "Ljava/lang/String;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForUsername:Ld42;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForPassword:Ld42;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForCipherStorage:Ld42;

    .line 8
    .line 9
    iput-object p5, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$service:Ljava/lang/String;

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForUsername:Ld42;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForPassword:Ld42;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForCipherStorage:Ld42;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$service:Ljava/lang/String;

    .line 12
    .line 13
    move-object v6, p1

    .line 14
    invoke-direct/range {v0 .. v6}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;-><init>(Lcom/oblador/keychain/DataStorePrefsStorage;Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lq60;

    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->invoke(Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->create(Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->label:I

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    const/4 v2, 0x1

    .line 8
    if-eqz v0, :cond_1

    .line 9
    .line 10
    if-ne v0, v2, :cond_0

    .line 11
    .line 12
    return-object p1

    .line 13
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 14
    .line 15
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-object v1

    .line 19
    :cond_1
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 20
    .line 21
    invoke-static {p1}, Lcom/oblador/keychain/DataStorePrefsStorage;->access$getPrefs$p(Lcom/oblador/keychain/DataStorePrefsStorage;)Lr90;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    new-instance v3, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;

    .line 26
    .line 27
    iget-object v4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForUsername:Ld42;

    .line 28
    .line 29
    iget-object v5, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForPassword:Ld42;

    .line 30
    .line 31
    iget-object v6, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$keyForCipherStorage:Ld42;

    .line 32
    .line 33
    iget-object v7, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->$service:Ljava/lang/String;

    .line 34
    .line 35
    const/4 v8, 0x0

    .line 36
    invoke-direct/range {v3 .. v8}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;-><init>(Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V

    .line 37
    .line 38
    .line 39
    iput v2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->label:I

    .line 40
    .line 41
    new-instance v0, La42;

    .line 42
    .line 43
    invoke-direct {v0, v3, v1, v2}, La42;-><init>(Lkotlin/jvm/functions/Function2;Lq60;B)V

    .line 44
    .line 45
    .line 46
    invoke-interface {p1, v0, p0}, Lr90;->a(Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    sget-object p1, Lq70;->W:Lq70;

    .line 51
    .line 52
    if-ne p0, p1, :cond_2

    .line 53
    .line 54
    return-object p1

    .line 55
    :cond_2
    return-object p0
.end method
