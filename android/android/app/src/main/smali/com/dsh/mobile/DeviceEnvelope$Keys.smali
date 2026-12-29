.class public final Lcom/dsh/mobile/DeviceEnvelope$Keys;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DeviceEnvelope;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Keys"
.end annotation


# instance fields
.field private final down:[B

.field private final sig:[B

.field private final up:[B


# direct methods
.method public constructor <init>([B[B[B)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->up:[B

    .line 14
    .line 15
    iput-object p2, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->down:[B

    .line 16
    .line 17
    iput-object p3, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->sig:[B

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final getDown()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->down:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSig()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->sig:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUp()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DeviceEnvelope$Keys;->up:[B

    .line 2
    .line 3
    return-object p0
.end method
