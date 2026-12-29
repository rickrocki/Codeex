.class public final Lsc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final synthetic a:Ltc1;

.field public final synthetic b:Lld1;

.field public final synthetic c:Ljava/lang/Object;

.field public final synthetic d:Lkd1;

.field public final synthetic e:Lsd2;

.field public final synthetic f:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ltc1;Ljava/lang/Object;Lsd2;Ljava/lang/String;Lld1;Lkd1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lsc1;->a:Ltc1;

    .line 5
    .line 6
    iput-object p5, p0, Lsc1;->b:Lld1;

    .line 7
    .line 8
    iput-object p2, p0, Lsc1;->c:Ljava/lang/Object;

    .line 9
    .line 10
    iput-object p6, p0, Lsc1;->d:Lkd1;

    .line 11
    .line 12
    iput-object p3, p0, Lsc1;->e:Lsd2;

    .line 13
    .line 14
    iput-object p4, p0, Lsc1;->f:Ljava/lang/String;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v4, p0, Lsc1;->e:Lsd2;

    .line 2
    .line 3
    iget-object v5, p0, Lsc1;->f:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v0, p0, Lsc1;->a:Ltc1;

    .line 6
    .line 7
    iget-object v1, p0, Lsc1;->b:Lld1;

    .line 8
    .line 9
    iget-object v2, p0, Lsc1;->c:Ljava/lang/Object;

    .line 10
    .line 11
    iget-object v3, p0, Lsc1;->d:Lkd1;

    .line 12
    .line 13
    invoke-virtual/range {v0 .. v5}, Ltc1;->a(Lld1;Ljava/lang/Object;Lkd1;Lsd2;Ljava/lang/String;)Lo;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object p0, p0, Lsc1;->b:Lld1;

    .line 6
    .line 7
    invoke-virtual {p0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string v1, "uri"

    .line 12
    .line 13
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
