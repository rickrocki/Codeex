.class public final Li90;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public W:Ljavax/inject/Provider;

.field public X:La93;

.field public Y:Ljavax/inject/Provider;

.field public Z:Ljavax/inject/Provider;

.field public a0:Ljavax/inject/Provider;


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Li90;->Z:Ljavax/inject/Provider;

    .line 2
    .line 3
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lah2;

    .line 8
    .line 9
    invoke-virtual {p0}, Lah2;->close()V

    .line 10
    .line 11
    .line 12
    return-void
.end method
