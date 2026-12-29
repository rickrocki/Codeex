.class public final Ldb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lqo2;
.implements Lit0;
.implements Lsz0;


# instance fields
.field public final synthetic W:Lso2;


# direct methods
.method public constructor <init>(Lso2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ldb2;->W:Lso2;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Ldb2;->W:Lso2;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lso2;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    sget-object p0, Lq70;->W:Lq70;

    .line 7
    .line 8
    return-object p0
.end method

.method public final k(Lg70;ILyk;)Lit0;
    .locals 1

    .line 1
    if-ltz p2, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    if-lt p2, v0, :cond_1

    .line 5
    .line 6
    :cond_0
    const/4 v0, -0x2

    .line 7
    if-ne p2, v0, :cond_2

    .line 8
    .line 9
    :cond_1
    sget-object v0, Lyk;->X:Lyk;

    .line 10
    .line 11
    if-eq p3, v0, :cond_3

    .line 12
    .line 13
    :cond_2
    invoke-static {p0, p1, p2, p3}, Lvi3;->e(Ldl2;Lg70;ILyk;)Lit0;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    :cond_3
    return-object p0
.end method
