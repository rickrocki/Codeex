.class public abstract Lwe0;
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
    const/4 v3, 0x3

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
