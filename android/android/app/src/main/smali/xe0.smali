.class public abstract Lxe0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static volatile a:Lf82;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Ld82;->c:Ld82;

    .line 2
    .line 3
    invoke-static {}, Lif0;->a()Lif0;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    new-instance v2, Lse0;

    .line 8
    .line 9
    const/4 v3, 0x4

    .line 10
    invoke-direct {v2, v3}, Lse0;-><init>(B)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, v1, v2}, Ld82;->a(Lif0;Lz50;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public static final a()Lf82;
    .locals 1

    .line 1
    sget-object v0, Lxe0;->a:Lf82;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    const-string v0, "all"

    .line 7
    .line 8
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    throw v0
.end method
