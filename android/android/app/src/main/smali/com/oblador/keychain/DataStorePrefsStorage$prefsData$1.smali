.class final Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/DataStorePrefsStorage;->getPrefsData()Lf42;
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
    c = "com.oblador.keychain.DataStorePrefsStorage$prefsData$1"
    f = "DataStorePrefsStorage.kt"
    l = {
        0x23
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field label:I

.field final synthetic this$0:Lcom/oblador/keychain/DataStorePrefsStorage;


# direct methods
.method public constructor <init>(Lcom/oblador/keychain/DataStorePrefsStorage;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/oblador/keychain/DataStorePrefsStorage;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 4
    .line 5
    invoke-direct {v0, p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;-><init>(Lcom/oblador/keychain/DataStorePrefsStorage;Lq60;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lq60;

    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->invoke(Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->create(Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->label:I

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    return-object p1

    .line 12
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_1
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->this$0:Lcom/oblador/keychain/DataStorePrefsStorage;

    .line 20
    .line 21
    invoke-static {p1}, Lcom/oblador/keychain/DataStorePrefsStorage;->access$getPrefs$p(Lcom/oblador/keychain/DataStorePrefsStorage;)Lr90;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-interface {p1}, Lr90;->getData()Lit0;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    iput v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$prefsData$1;->label:I

    .line 30
    .line 31
    invoke-static {p1, p0}, Ld14;->a(Lit0;Ls60;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    sget-object p1, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-ne p0, p1, :cond_2

    .line 38
    .line 39
    return-object p1

    .line 40
    :cond_2
    return-object p0
.end method
