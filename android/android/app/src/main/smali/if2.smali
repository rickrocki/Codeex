.class public final Lif2;
.super Lch1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a0:Lzw;


# direct methods
.method public constructor <init>(Lzw;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lon1;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lif2;->a0:Lzw;

    .line 5
    .line 6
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
    .locals 0

    .line 1
    iget-object p0, p0, Lif2;->a0:Lzw;

    .line 2
    .line 3
    sget-object p1, Ln13;->a:Ln13;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
