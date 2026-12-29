.class public abstract Lbr0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ly50;

.field public final b:Li62;

.field public c:J

.field public d:I

.field public e:Ln12;

.field public f:B

.field public g:Lgm;


# direct methods
.method public constructor <init>(Ly50;Li62;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lbr0;->a:Ly50;

    .line 11
    .line 12
    iput-object p2, p0, Lbr0;->b:Li62;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a()Ll62;
    .locals 0

    .line 1
    iget-object p0, p0, Lbr0;->b:Li62;

    .line 2
    .line 3
    check-cast p0, Lth;

    .line 4
    .line 5
    iget-object p0, p0, Lth;->c:Lxf1;

    .line 6
    .line 7
    return-object p0
.end method

.method public final b()Landroid/net/Uri;
    .locals 0

    .line 1
    iget-object p0, p0, Lbr0;->b:Li62;

    .line 2
    .line 3
    check-cast p0, Lth;

    .line 4
    .line 5
    iget-object p0, p0, Lth;->a:Lld1;

    .line 6
    .line 7
    invoke-virtual {p0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    return-object p0
.end method
