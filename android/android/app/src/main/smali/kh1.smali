.class public final Lkh1;
.super Lch1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Lkj2;

.field public final synthetic b0:Loh1;


# direct methods
.method public constructor <init>(Loh1;Lkj2;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkh1;->b0:Loh1;

    .line 2
    .line 3
    invoke-direct {p0}, Lon1;-><init>()V

    .line 4
    .line 5
    .line 6
    iput-object p2, p0, Lkh1;->a0:Lkj2;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final l()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final m(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object p1, p0, Lkh1;->b0:Loh1;

    .line 2
    .line 3
    sget-object v0, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object p0, p0, Lkh1;->a0:Lkj2;

    .line 6
    .line 7
    invoke-virtual {p0, p1, v0}, Lkj2;->i(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method
