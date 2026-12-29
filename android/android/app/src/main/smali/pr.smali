.class public interface abstract Lpr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lor;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lor;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lpr;->a:Lor;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public abstract a()V
.end method

.method public abstract b(Lhk2;)V
.end method

.method public c()V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract d(Lb50;)V
.end method

.method public abstract e()Lom1;
.end method

.method public abstract f(F)Lom1;
.end method

.method public abstract g(I)V
.end method

.method public h(Lyb1;)V
    .locals 0

    .line 1
    return-void
.end method

.method public abstract i(Ljava/util/ArrayList;II)Lom1;
.end method

.method public abstract j(Z)Lom1;
.end method

.method public k(I)Lom1;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "Setting torch strength is not supported on the device."

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    new-instance p1, Lud1;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    invoke-direct {p1, p0, v0}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 12
    .line 13
    .line 14
    return-object p1
.end method

.method public l(Z)Lom1;
    .locals 1

    .line 1
    new-instance p0, Ljr;

    .line 2
    .line 3
    const-string p1, "Not supported!"

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-direct {p0, p1, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    new-instance p1, Lud1;

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    invoke-direct {p1, p0, v0}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    return-object p1
.end method

.method public abstract m()Lb50;
.end method

.method public abstract n(I)Lom1;
.end method

.method public abstract o()V
.end method

.method public abstract p(Leu0;)Lom1;
.end method

.method public q()V
    .locals 0

    .line 1
    return-void
.end method

.method public r(I)Lom1;
    .locals 0

    .line 1
    new-instance p0, Lnr;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-static {p0}, Lxf2;->e(Ljava/lang/Object;)Lud1;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method
