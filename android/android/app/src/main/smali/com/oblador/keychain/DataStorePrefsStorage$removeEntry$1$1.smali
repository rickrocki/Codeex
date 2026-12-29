.class final Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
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
    c = "com.oblador.keychain.DataStorePrefsStorage$removeEntry$1$1"
    f = "DataStorePrefsStorage.kt"
    l = {}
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

.field synthetic L$0:Ljava/lang/Object;

.field label:I


# direct methods
.method public constructor <init>(Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ld42;",
            "Ld42;",
            "Ld42;",
            "Ljava/lang/String;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForUsername:Ld42;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForPassword:Ld42;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$service:Ljava/lang/String;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6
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
    new-instance v0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForUsername:Ld42;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForPassword:Ld42;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$service:Ljava/lang/String;

    .line 10
    .line 11
    move-object v5, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;-><init>(Ld42;Ld42;Ld42;Ljava/lang/String;Lq60;)V

    .line 13
    .line 14
    .line 15
    iput-object p1, v0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->L$0:Ljava/lang/Object;

    .line 16
    .line 17
    return-object v0
.end method

.method public final invoke(Ldu1;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ldu1;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Ldu1;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->invoke(Ldu1;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->L$0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldu1;

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    iget p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->label:I

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForUsername:Ld42;

    .line 13
    .line 14
    invoke-virtual {v0, p1}, Ldu1;->d(Ld42;)V

    .line 15
    .line 16
    .line 17
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForPassword:Ld42;

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Ldu1;->d(Ld42;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$keyForCipherStorage:Ld42;

    .line 23
    .line 24
    invoke-virtual {v0, p1}, Ldu1;->d(Ld42;)V

    .line 25
    .line 26
    .line 27
    iget-object p1, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$service:Ljava/lang/String;

    .line 28
    .line 29
    const-string v1, ":a"

    .line 30
    .line 31
    invoke-static {p1, v1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    new-instance v1, Ld42;

    .line 36
    .line 37
    invoke-direct {v1, p1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0, v1}, Ldu1;->d(Ld42;)V

    .line 41
    .line 42
    .line 43
    iget-object p0, p0, Lcom/oblador/keychain/DataStorePrefsStorage$removeEntry$1$1;->$service:Ljava/lang/String;

    .line 44
    .line 45
    const-string p1, ":k"

    .line 46
    .line 47
    invoke-static {p0, p1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    new-instance p1, Ld42;

    .line 52
    .line 53
    invoke-direct {p1, p0}, Ld42;-><init>(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0, p1}, Ldu1;->d(Ld42;)V

    .line 57
    .line 58
    .line 59
    sget-object p0, Ln13;->a:Ln13;

    .line 60
    .line 61
    return-object p0

    .line 62
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 63
    .line 64
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    const/4 p0, 0x0

    .line 68
    return-object p0
.end method
