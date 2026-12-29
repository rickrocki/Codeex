.class public final synthetic Ln40;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le72;


# instance fields
.field public final a:Lp40;

.field public final b:Lt30;


# direct methods
.method public constructor <init>(Lp40;Lt30;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ln40;->a:Lp40;

    .line 5
    .line 6
    iput-object p2, p0, Ln40;->b:Lt30;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Ln40;->b:Lt30;

    .line 2
    .line 3
    iget-object v1, v0, Lt30;->d:Lm40;

    .line 4
    .line 5
    new-instance v2, Lve2;

    .line 6
    .line 7
    iget-object p0, p0, Ln40;->a:Lp40;

    .line 8
    .line 9
    invoke-direct {v2, v0, p0}, Lve2;-><init>(Lt30;Li40;)V

    .line 10
    .line 11
    .line 12
    invoke-interface {v1, v2}, Lm40;->create(Li40;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method
