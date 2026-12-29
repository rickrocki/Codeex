.class public interface abstract Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/common/mapbuffer/MapBuffer;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x609
    name = "Entry"
.end annotation


# virtual methods
.method public abstract getBooleanValue()Z
.end method

.method public abstract getDoubleBufferValue()[D
.end method

.method public abstract getDoubleValue()D
.end method

.method public abstract getIntBufferValue()[I
.end method

.method public abstract getIntValue()I
.end method

.method public abstract getKey()I
.end method

.method public abstract getLongValue()J
.end method

.method public abstract getMapBufferListValue()Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/common/mapbuffer/MapBuffer;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getMapBufferValue()Lcom/facebook/react/common/mapbuffer/MapBuffer;
.end method

.method public abstract getStringValue()Ljava/lang/String;
.end method

.method public abstract getType()Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
.end method
