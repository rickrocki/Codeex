.class public final Lmw1;
.super Lm;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzg1;


# static fields
.field public static final X:Lmw1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lmw1;

    .line 2
    .line 3
    sget-object v1, La24;->Z:La24;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lm;-><init>(Lf70;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lmw1;->X:Lmw1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final D(Lkotlin/jvm/functions/Function1;)Lpg0;
    .locals 0

    .line 1
    sget-object p0, Lnw1;->W:Lnw1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final F()Ltl0;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "This job is always active"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final d()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final e(Ljava/util/concurrent/CancellationException;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final isCancelled()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final o(Loh1;)Lu00;
    .locals 0

    .line 1
    sget-object p0, Lnw1;->W:Lnw1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final p(Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "This job is always active"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final s()Ljava/util/concurrent/CancellationException;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    const-string v0, "This job is always active"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final start()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "NonCancellable"

    .line 2
    .line 3
    return-object p0
.end method

.method public final w(ZZLc21;)Lpg0;
    .locals 0

    .line 1
    sget-object p0, Lnw1;->W:Lnw1;

    .line 2
    .line 3
    return-object p0
.end method
