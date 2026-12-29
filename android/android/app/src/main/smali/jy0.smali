.class public final Ljy0;
.super Ljava/lang/RuntimeException;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lky0;

.field public final X:Ljava/lang/Throwable;


# direct methods
.method public constructor <init>(Lky0;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-direct {p0, p2}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ljy0;->W:Lky0;

    .line 5
    .line 6
    iput-object p2, p0, Ljy0;->X:Ljava/lang/Throwable;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getCause()Ljava/lang/Throwable;
    .locals 0

    .line 1
    iget-object p0, p0, Ljy0;->X:Ljava/lang/Throwable;

    .line 2
    .line 3
    return-object p0
.end method
